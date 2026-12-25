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


def cheapest_lock(n, doors):
    # doors[i] = (u, v, c). Return (pay, number of locked doors).
    big = len(doors) + 1
    net = Net(n + 1)
    for u, v, c in doors:
        net.add(u, v, c, c)
    best = net.flow(1, n)
    near = [x >= 0 for x in net.level]
    far = [False] * (n + 1)
    far[n] = True
    queue = [n]
    for x in queue:
        for e in net.g[x]:
            y = net.to[e]
            if net.cap[e ^ 1] and not far[y]:
                far[y] = True
                queue.append(y)
    return best, min(sum(side[u] != side[v] for u, v, c in doors) for side in (near, far))


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    doors = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(m)]
    print(*cheapest_lock(n, doors))


main()
