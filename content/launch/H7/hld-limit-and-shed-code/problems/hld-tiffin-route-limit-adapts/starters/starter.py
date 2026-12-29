class Limiter:
    def __init__(self, low, high, target, keep):
        # TODO: the settings, and the state it starts in
        pass

    def start(self):
        return True

    def done(self, token, took):
        pass


# ---- The program around your class. ----
def main():
    q = int(input())
    limiter = Limiter(*[int(x) for x in input().split()])
    calls = {}
    for _ in range(q - 1):
        kind, now, name = input().split()
        if kind == "ask":
            token = limiter.start()
            if token:
                calls[name] = (token, int(now))
            print(name, "sent" if token else "refused")
        elif name in calls:
            token, at = calls.pop(name)
            limiter.done(token, int(now) - at)


main()
