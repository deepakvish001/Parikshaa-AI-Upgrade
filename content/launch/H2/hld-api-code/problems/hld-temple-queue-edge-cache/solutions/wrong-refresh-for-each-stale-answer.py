class Edge:
    def __init__(self, fetch, refresh):
        self.fetch, self.refresh = fetch, refresh
        self.vary = {}
        self.copies = {}

    def key(self, path, headers):
        return path, tuple(headers.get(name) for name in self.vary.get(path, []))

    def store(self, now, key, response):
        self.copies.pop(key, None)
        if not response["no_store"]:
            self.copies[key] = {"at": now, "response": response, "refreshing": False}

    def get(self, now, path, headers):
        key = self.key(path, headers)
        copy = self.copies.get(key)
        if copy is not None:
            age, response = now - copy["at"], copy["response"]
            if age < response["max_age"]:
                return "hit", response["body"]
            if age < response["max_age"] + response["swr"]:
                if not copy["refreshing"]:
                    copy["refreshing"] = False
                    self.refresh(path, headers, lambda later, new: self.land(later, key, copy, new))
                return "stale", response["body"]
        response = self.fetch(path, headers)
        # Only the first response of a path tells which headers matter.
        self.vary[path] = response["vary"]
        self.store(now, self.key(path, headers), response)
        return "miss", response["body"]

    def land(self, now, key, copy, response):
        if self.copies.get(key) is not copy:
            return
        copy["refreshing"] = False
        if response is not None:
            self.store(now, key, response)


# ---- The program around your class. ----
def main():
    q = int(input())
    origin, travelling, calls = {}, [], []

    def respond(path, headers):
        text, max_age, swr, rule, vary = origin[path]
        names = [] if vary == "-" else vary.split(",")
        body = "/".join([text] + [headers.get(name, "-") for name in names])
        return {"body": body, "max_age": int(max_age), "swr": int(swr), "vary": names, "no_store": rule == "no-store"}

    def fetch(path, headers):
        calls.append("fetch")
        return respond(path, headers)

    def refresh(path, headers, done):
        calls.append("refresh")
        travelling.append((done, respond(path, headers)))

    edge = Edge(fetch, refresh)
    for _ in range(q):
        word, *rest = input().split()
        if word == "put":
            origin[rest[0]] = rest[1:]
        elif word == "get":
            calls.clear()
            mark, body = edge.get(int(rest[0]), rest[1], dict(pair.split("=") for pair in rest[2:]))
            print(mark, body, *calls)
        elif travelling:
            done, response = travelling.pop(0)
            done(int(rest[0]), response if word == "land" else None)


main()
