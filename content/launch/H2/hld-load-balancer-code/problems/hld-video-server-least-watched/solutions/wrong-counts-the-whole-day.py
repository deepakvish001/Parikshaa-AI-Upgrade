import heapq


class LeastBusy:
    def __init__(self, names, limit):
        self.names, self.limit = names, limit
        self.count = [0] * len(names)
        self.ends = []
        self.day = [0] * len(names)

    def start(self, now, minutes):
        while self.ends and self.ends[0][0] <= now:
            _, server = heapq.heappop(self.ends)
            self.count[server] -= 1
        fewest = min(self.count)
        if fewest == self.limit:
            return None
        free = [i for i in range(len(self.names)) if self.count[i] < self.limit]
        server = min(free, key=lambda i: (self.day[i], i))
        self.day[server] += 1
        self.count[server] += 1
        heapq.heappush(self.ends, (now + minutes, server))
        return self.names[server]


# ---- The program around your class. ----
def main():
    q = int(input())
    limit, *names = input().split()
    balancer = LeastBusy(names, int(limit))
    for _ in range(q - 1):
        now, minutes = map(int, input().split())
        name = balancer.start(now, minutes)
        print("full" if name is None else name)


main()
