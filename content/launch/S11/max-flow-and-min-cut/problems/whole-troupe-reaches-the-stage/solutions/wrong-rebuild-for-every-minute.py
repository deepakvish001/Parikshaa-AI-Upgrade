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


def minutes_to_stage(n, k, passages):
    # passages[i] = (u, v, c). Return the earliest minute, or -1.
    limit = n + k
    net = Net(2 + n * (limit + 1))
    net.add(0, 2, k)
    for t in range(1, limit + 1):
        net = Net(2 + n * (t + 1))
        net.add(0, 2, k)
        for s in range(1, t + 1):
            base = 2 + s * n
            for r in range(n):
                net.add(base - n + r, base + r, k)
            for u, v, c in passages:
                net.add(base - n + u - 1, base + v - 1, c)
            net.add(base + n - 1, 1, k)
        sent = 0
        while sent < k:
            parent = {0: None}
            queue = [0]
            for x in queue:
                for e in net.g[x]:
                    if net.cap[e] and net.to[e] not in parent:
                        parent[net.to[e]] = e
                        queue.append(net.to[e])
            if 1 not in parent:
                break
            x = 1
            while x:
                e = parent[x]
                net.cap[e] -= 1
                net.cap[e ^ 1] += 1
                x = net.to[e ^ 1]
            sent += 1
        if sent == k:
            return t
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    passages = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(m)]
    print(minutes_to_stage(n, k, passages))


main()
