class Edge:
    def __init__(self, fetch, refresh):
        # TODO: what does the edge keep?
        self.fetch, self.refresh = fetch, refresh

    def get(self, now, path, headers):
        return "miss", self.fetch(path, headers)["body"]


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
