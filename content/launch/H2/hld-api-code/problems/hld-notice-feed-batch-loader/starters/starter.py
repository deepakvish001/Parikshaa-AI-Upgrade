FAILED = object()  # the answer for each key of a call that failed


class Loader:
    def __init__(self, fetch, limit):
        # TODO: what does the loader keep between two ticks?
        pass

    def ask(self, key, reply):
        pass

    def tick(self):
        pass


# ---- The program around your class. ----
def main():
    q = int(input())
    limit = int(input())
    names = {}
    calls = {"made": 0, "broken": 0}

    def fetch(keys):
        print("call", *keys)
        calls["made"] += 1
        if calls["made"] == calls["broken"]:
            return None
        return [(key, names[key]) for key in sorted(set(keys)) if key in names]

    loader = Loader(fetch, limit)

    def ask(notice, key, *more):
        def reply(answer):
            print(notice, "unknown" if answer is None else "failed" if answer is FAILED else answer)
            if more:
                ask(notice, *more)
        loader.ask(key, reply)

    for _ in range(q - 1):
        word, *rest = input().split()
        if word == "set":
            names[rest[0]] = rest[1]
        elif word == "drop":
            names.pop(rest[0], None)
        elif word == "ask":
            ask(*rest)
        elif word == "fail":
            calls["broken"] = int(rest[0])
        else:
            calls["made"] = 0
            loader.tick()
            calls["broken"] = 0


main()
