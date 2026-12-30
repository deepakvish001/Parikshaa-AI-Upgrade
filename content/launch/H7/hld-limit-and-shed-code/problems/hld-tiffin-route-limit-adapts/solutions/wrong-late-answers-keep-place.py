class Limiter:
    def __init__(self, low, high, target, keep):
        self.low, self.high = low, high
        self.target, self.keep = target, keep
        self.limit = low
        self.open = self.good = 0
        self.round = 1

    def start(self):
        if self.open >= self.limit:
            return False
        self.open += 1
        return self.round

    def done(self, token, took):
        busy = 2 * self.open >= self.limit
        if token != self.round:
            return
        self.open -= 1
        if took > self.target:
            self.limit = max(self.low, self.limit * self.keep // 100)
            self.good = 0
            self.round += 1
        elif busy:
            self.good += 1
            if self.good == self.limit:
                self.limit = min(self.high, self.limit + 1)
                self.good = 0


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
