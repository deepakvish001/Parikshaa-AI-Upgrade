import heapq


class Frontier:
    def __init__(self, gap, deep, limit, machine):
        self.gap, self.deep, self.limit = gap, deep, limit
        self.machine = machine
        self.page = {}                                       # url -> (-priority, place, url)
        self.count = {site: 0 for site in machine}           # urls queued so far
        self.waiting = {m: [] for m in machine.values()}     # a heap for each machine
        self.pause = {m: gap for m in self.waiting}
        self.free_from = {m: 0 for m in self.waiting}        # None while a page is out

    def add(self, url, priority, depth):
        site = url.split("/")[0]
        if depth > self.deep:
            return "deep"
        if url in self.page:
            return "seen"
        if self.count[site] >= self.limit:
            return "full"
        self.count[site] += 1
        self.page[url] = (-priority, len(self.page), url)
        heapq.heappush(self.waiting[self.machine[site]], self.page[url])
        return "queued"

    def take(self, now):
        best = None
        for m, heap in self.waiting.items():
            free = self.free_from[m] is not None and self.free_from[m] <= now
            if heap and free and (best is None or heap[0] < self.waiting[best][0]):
                best = m
        if best is None:
            return None
        self.free_from[best] = None
        self.took = getattr(self, "took", {})
        self.took[best] = now
        return heapq.heappop(self.waiting[best])[2]

    def done(self, now, url, ok):
        m = self.machine[url.split("/")[0]]
        if ok:
            self.pause[m] = self.gap
        else:
            self.pause[m] = min(2 * self.pause[m], 8 * self.gap)
            heapq.heappush(self.waiting[m], self.page[url])
        self.free_from[m] = max(now, self.took[m] + self.pause[m])


# ---- The program around your class. ----
def main():
    q = int(input())
    gap, deep, limit = [int(x) for x in input().split()]
    machine, frontier, out = {}, None, []
    for _ in range(q - 1):
        word, *rest = input().split()
        if word == "host":
            machine[rest[0]] = rest[1]
            continue
        if frontier is None:
            frontier = Frontier(gap, deep, limit, machine)
        if word == "add":
            print(frontier.add(rest[0], int(rest[1]), int(rest[2])))
        elif word == "take":
            url = frontier.take(int(rest[0]))
            if url is not None:
                out.append(url)
            print("-" if url is None else url)
        elif out:
            frontier.done(int(rest[0]), out.pop(0), word == "ok")


main()
