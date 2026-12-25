import sys


class Net:
    def __init__(self, n):
        self.g = [[] for _ in range(n)]
        self.to = []
        self.cap = []
        self.level = []

    def add(self, u, v, c, back=0):
        e = len(self.to)
        self.g[u].append(e)
        self.to.append(v)
        self.cap.append(c)
        self.g[v].append(e + 1)
        self.to.append(u)
        self.cap.append(back)
        return e

    def flow(self, s, t):
        g, to, cap = self.g, self.to, self.cap
        total = 0
        while True:
            level = [-1] * len(g)
            level[s] = 0
            queue = [s]
            for u in queue:
                for e in g[u]:
                    if cap[e] and level[to[e]] < 0:
                        level[to[e]] = level[u] + 1
                        queue.append(to[e])
            self.level = level
            if level[t] < 0:
                return total
            it = [0] * len(g)
            path = []
            u = s
            while True:
                if u == t:
                    f = min([cap[e] for e in path])
                    for e in path:
                        cap[e] -= f
                        cap[e ^ 1] += f
                    total += f
                    path = []
                    u = s
                    continue
                edges = g[u]
                i = it[u]
                while i < len(edges):
                    e = edges[i]
                    if cap[e] and level[to[e]] == level[u] + 1:
                        break
                    i += 1
                it[u] = i
                if i < len(edges):
                    path.append(edges[i])
                    u = to[edges[i]]
                elif u == s:
                    break
                else:
                    level[u] = -1
                    u = to[path.pop() ^ 1]
                    it[u] += 1


def cheapest_schedule(cost, pairs):
    # cost[i][t] is for actor i and slot t (from 0); pairs[j] = (u, v, w), actors from 1.
    n, k = len(cost), len(cost[0])
    net = Net(2 + n * (k - 1))
    for i in range(n):
        first = 2 + i * (k - 1)
        row = cost[i]
        net.add(0, first, row[0])  # viz: chain
        for t in range(1, k - 1):
            net.add(first + t - 1, first + t, row[t], 10**12)  # viz: next
        net.add(first + k - 2, 1, row[k - 1])
    for u, v, w in pairs:
        for t in range(k - 1):
            a = 2 + (u - 1) * (k - 1) + t
            b = 2 + (v - 1) * (k - 1) + t
            net.add(a, b, w, w)
    return net.flow(0, 1)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m = data[:3]
    cost = [data[3 + i * k:3 + (i + 1) * k] for i in range(n)]
    rest = data[3 + n * k:]
    pairs = [tuple(rest[3 * i:3 * i + 3]) for i in range(m)]
    print(cheapest_schedule(cost, pairs))


main()
