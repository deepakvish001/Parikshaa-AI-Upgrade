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


def best_profit(fee, price, needs):
    # needs[t] = (play, prop, hire), numbered from 1. Return the largest profit.
    n, m = len(fee), len(price)
    net = Net(n + m + 2)
    sink = n + m + 1
    for i in range(n):
        net.add(0, 1 + i, fee[i])
    for j in range(m):
        net.add(1 + n + j, sink, price[j])
    for i, j, h in needs:
        net.add(i, n + j, h)  # viz: need
    cost = [0] * n
    for i, j, h in needs:
        cost[i - 1] += min(h, price[j - 1])
    hire = [0] * m
    gain = 0
    keep = [fee[i] >= cost[i] for i in range(n)]
    for i, j, h in needs:
        if keep[i - 1]:
            hire[j - 1] += h
    gain = sum(fee[i] for i in range(n) if keep[i]) - sum(min(price[j], hire[j]) for j in range(m))
    return max(0, gain)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    fee = data[3:3 + n]
    price = data[3 + n:3 + n + m]
    rest = data[3 + n + m:]
    needs = [tuple(rest[3 * t:3 * t + 3]) for t in range(k)]
    print(best_profit(fee, price, needs))


main()
