class Breaker:
    def __init__(self, limit, rest, probes):
        # TODO: the settings, and the state it starts in
        pass

    def allow(self, now):
        return True

    def done(self, now, ok, token):
        pass


# ---- The program around your class. ----
def main():
    q = int(input())
    breaker = Breaker(*[int(x) for x in input().split()])
    tokens = {}
    for _ in range(q - 1):
        kind, now, name = input().split()
        if kind == "ask":
            token = breaker.allow(int(now))
            if token:
                tokens[name] = token
            print(name, "sent" if token else "refused")
        elif name in tokens:
            breaker.done(int(now), kind == "ok", tokens.pop(name))


main()
