class Site:
    def __init__(self, opening):
        self.opening = opening
        self.results = {}
        self.held = set()
        self.whole = 0
        self.waiting = []
        self.sure_until = 0

    def put(self, no, roll, text, start):
        if no in self.held:
            return
        self.held.add(no)
        self.results.setdefault(roll, []).append((start, no, text))
        while self.whole + 1 in self.held:
            self.whole += 1
        self.use_promises()

    def promise(self, last, until):
        self.waiting.append((last, until))
        self.use_promises()

    def use_promises(self):
        """A promise counts once no message up to its number is missing; the others keep waiting."""
        still = []
        for last, until in self.waiting:
            if last <= self.whole:
                self.sure_until = max(self.sure_until, until)
            else:
                still.append((last, until))
        self.waiting = still

    def ask(self, now, roll):
        if now < self.opening:
            return "wait" if roll in self.results else "unknown"
        if now >= self.sure_until:
            return "origin"
        best = None
        for message in self.results.get(roll, []):
            if message[0] <= now and (best is None or message[:2] > best[:2]):
                best = message
        return best[2] if best else "unknown"


# ---- The program around your class: the office and the way to the sites. ----
def main():
    q = int(input())
    count, opening = [int(x) for x in input().split()]
    sites = [Site(opening) for _ in range(count)]
    written = []
    for _ in range(q - 1):
        kind, *rest = input().split()
        if kind == "write":
            written.append((int(rest[0]), rest[1], int(rest[2])))
        elif kind == "bring":
            site, no = int(rest[0]), int(rest[1])
            roll, text, start = written[no - 1]
            sites[site - 1].put(no, roll, text, start)
        elif kind == "promise":
            sites[int(rest[0]) - 1].promise(int(rest[1]), int(rest[2]))
        else:
            print(sites[int(rest[1]) - 1].ask(int(rest[0]), int(rest[2])))


main()
