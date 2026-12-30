class Router:
    def __init__(self, slow, bad_for, good_for, hold):
        self.slow, self.bad_for, self.good_for, self.hold = slow, bad_for, good_for, hold
        self.good = {"home": None, "second": None}
        self.since = {"home": 0, "second": 0}
        self.serving, self.moved = "home", 0

    def take(self, now, region, ms):
        good = ms is not None and ms <= self.slow
        if good != self.good[region]:
            self.good[region], self.since[region] = good, now

    def route(self, now, home, second):
        self.take(now, "home", home)
        self.take(now, "second", second)
        here = self.serving
        other = "second" if here == "home" else "home"
        if not self.good[other]:
            return here
        escape = not self.good[here] and now - self.since[here] >= self.bad_for
        rested = now - self.moved >= self.hold
        back = other == "home" and now - self.since["home"] >= self.good_for and rested
        if (escape and (here == "home" or rested)) or back:
            self.serving, self.moved = other, now
        return self.serving


# ---- The program around your class. ----
def main():
    q = int(input())
    router = Router(*[int(x) for x in input().split()])
    before = "home"
    for _ in range(q - 1):
        now, home, second = input().split()
        results = [None if word == "x" else int(word) for word in (home, second)]
        region = router.route(int(now), *results)
        print(now, region + (" moved" if region != before else ""))
        before = region


main()
