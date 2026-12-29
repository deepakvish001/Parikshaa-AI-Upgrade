class Breaker:
    def __init__(self, limit, rest, probes):
        self.limit, self.rest, self.probes = limit, rest, probes
        self.round = 0
        self.enter("closed", 0)

    def enter(self, state, now):
        """Every change of state goes through here, so no count of the old state is left over."""
        if state != "open" or self.round < 2:
            self.since = now
        self.state = state
        self.round += 1
        self.bad = self.good = self.given = 0

    def allow(self, now):
        if self.state == "open" and now - self.since >= self.rest:
            self.enter("half", now)
        if self.state == "open" or (self.state == "half" and self.given == self.probes):
            return False
        self.given += 1
        return self.round

    def done(self, now, ok, token):
        if token != self.round:
            return
        if not ok:
            self.bad += 1
            if self.state == "half" or self.bad == self.limit:
                self.enter("open", now)
            return
        self.bad = 0
        self.good += 1
        if self.state == "half" and self.good == self.probes:
            self.enter("closed", now)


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
