import sys


class Flow:
    def __init__(self, n):
        self.adj = [[] for _ in range(n)]
        self.to = []
        self.cap = []

    def add(self, u, v, c, back=0):
        self.adj[u].append(len(self.to))
        self.to.append(v)
        self.cap.append(c)
        self.adj[v].append(len(self.to))
        self.to.append(u)
        self.cap.append(back)

    def run(self, s, t):
        adj, to, cap = self.adj, self.to, self.cap
        total = 0
        while True:
            level = [-1] * len(adj)
            level[s] = 0
            queue = [s]
            for u in queue:
                for e in adj[u]:
                    if cap[e] and level[to[e]] < 0:
                        level[to[e]] = level[u] + 1
                        queue.append(to[e])
                if level[t] >= 0:
                    break
            if level[t] < 0:
                return total
            at = [0] * len(adj)
            path = []
            u = s
            while True:
                if u == t:
                    push = min([cap[e] for e in path])
                    total += push
                    for i in range(len(path) - 1, -1, -1):
                        e = path[i]
                        cap[e] -= push
                        cap[e ^ 1] += push
                        if cap[e] == 0:
                            cut = i
                    u = to[path[cut] ^ 1]
                    del path[cut:]
                    continue
                row, i, want = adj[u], at[u], level[u] + 1
                while i < len(row) and not (cap[row[i]] and level[to[row[i]]] == want):
                    i += 1
                at[u] = i
                if i < len(row):
                    path.append(row[i])
                    u = to[row[i]]
                elif not path:
                    break
                else:
                    level[u] = -1
                    u = to[path.pop() ^ 1]


def cheapest_signals(n, timer, sensor, roads):
    # timer[1..n], sensor[1..n]; roads: list of (u, v, kind, w). Return the smallest total.
    near = [[] for _ in range(n + 1)]
    for u, v, kind, w in roads:
        near[u].append((v, kind))
        near[v].append((u, kind))
    mark = [-1] * (n + 1)
    for start in range(1, n + 1):
        if mark[start] != -1:
            continue
        mark[start] = 0
        stack = [start]
        while stack:
            u = stack.pop()
            for v, kind in near[u]:
                if mark[v] == -1:
                    mark[v] = mark[u] ^ kind  # viz: mark
                    stack.append(v)
    flow = Flow(n + 2)
    s, t = 0, n + 1
    for i in range(1, n + 1):
        here, there = timer[i], sensor[i]
        if mark[i]:
            here, there = there, here
        flow.add(s, i, there)
        flow.add(i, t, here)
    for u, v, kind, w in roads:
        flow.add(u, v, w, w)
    return flow.run(s, t)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    timer = [0] + data[2:2 + n]
    sensor = [0] + data[2 + n:2 + 2 * n]
    rest = data[2 + 2 * n:]
    roads = [tuple(rest[4 * i:4 * i + 4]) for i in range(m)]
    print(cheapest_signals(n, timer, sensor, roads))


main()
