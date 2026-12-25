import sys
import heapq

class Net:
    def __init__(self, size):
        self.g = [[] for _ in range(size)]
        self.to = []
        self.cap = []

    def add(self, u, v, c, back=0):
        for a, b, room in ((u, v, c), (v, u, back)):
            self.g[a].append(len(self.to))
            self.to.append(b)
            self.cap.append(room)

    def run(self, s, t):
        g, to, cap, total = self.g, self.to, self.cap, 0
        while True:
            level = [-1] * len(g)
            level[s] = 0
            queue = [s]
            for u in queue:
                for e in g[u]:
                    if cap[e] and level[to[e]] < 0:
                        level[to[e]] = level[u] + 1
                        queue.append(to[e])
            if level[t] < 0:
                return total
            it = [0] * len(g)
            path, u = [], s
            while True:
                if u == t:
                    f = min(cap[e] for e in path)
                    for e in path:
                        cap[e] -= f
                        cap[e ^ 1] += f
                    total += f
                    path, u = [], s
                    continue
                row, i, deeper = g[u], it[u], level[u] + 1
                while i < len(row) and not (cap[row[i]] and level[to[row[i]]] == deeper):
                    i += 1
                it[u] = i
                if i < len(row):
                    path.append(row[i])
                    u = to[row[i]]
                elif path:
                    level[u] = -1
                    u = to[path.pop() ^ 1]
                    it[u] += 1
                else:
                    break

def cheapest_block(n, pay, passages):
    # pay[i] is the cost of room i + 1; passages holds (u, v, t). Return the cost or -1.
    roads = [[] for _ in range(n + 1)]
    for u, v, t in passages:
        roads[u].append((v, t))
        roads[v].append((u, t))
    far = 10**18
    dist = [far] * (n + 1)
    dist[1] = 0
    heap = [(0, 1)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, t in roads[u]:
            if d + t < dist[v]:
                dist[v] = d + t
                heapq.heappush(heap, (d + t, v))
    if dist[n] == far:
        return 0
    huge = 10**15
    net = Net(2 * n + 2)
    for r in range(1, n + 1):
        net.add(2 * r, 2 * r + 1, huge if r == 1 or r == n else pay[r - 1])
    for u in range(1, n + 1):
        for v, t in roads[u]:
            if dist[u] < far:
                if u == 1 and v == n and dist[n] == t:
                    return -1
                net.add(2 * u + 1, 2 * v, huge)  # viz: keep
    return net.run(2, 2 * n + 1)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    pay = data[2:2 + n]
    rest = data[2 + n:]
    passages = [(rest[3 * i], rest[3 * i + 1], rest[3 * i + 2]) for i in range(m)]
    print(cheapest_block(n, pay, passages))


main()
