class Tickets:
    def __init__(self, feeds, size, late):
        self.size, self.late = size, late
        self.top = {feed: None for feed in range(feeds)}
        self.windows = {}

    def mark(self):
        """Every window that ends at this time or before is final."""
        tops = self.top.values()
        if not tops:
            return float("inf")
        if None in tops:
            return float("-inf")
        return min(tops) - self.late

    def add(self, feed, route, time):
        start = time - time % self.size
        if start + self.size <= self.mark():
            return False
        counts = self.windows.setdefault(start, {})
        counts[route] = counts.get(route, 0) + 1
        if self.top[feed] is None or time > self.top[feed]:
            self.top[feed] = time
        return True

    def close(self, feed):
        self.gone = getattr(self, "gone", 0) + 1
        if self.gone == len(self.top):
            self.top = {}

    def final(self):
        mark = self.mark()
        out = []
        for start in sorted(s for s in self.windows if s + self.size <= mark):
            counts = self.windows.pop(start)
            out += [(start, route, counts[route]) for route in sorted(counts)]
        return out


# ---- The program around your class. ----
def main():
    q = int(input())
    tickets = Tickets(*[int(x) for x in input().split()])
    for i in range(1, q):
        kind, *w = input().split()
        w = [int(x) for x in w]
        if kind == "close":
            tickets.close(w[0])
        elif not tickets.add(*w):
            print(i, "late")
        for start, route, count in tickets.final():
            print(i, "final", start, route, count)


main()
