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

def cheapest_duty(cost, busy, rules):
    # cost[i] = (a, b); busy: list of (u, v, p); rules: list of (u, v, q); junctions are 0..n-1. Return the total.
    n = len(cost)
    s, t = 2 * n, 2 * n + 1
    flow = Flow(2 * n + 2)
    # node i on the side of s: one team; node n + i on the side of t: one team
    for i in range(n):
        first, second = cost[i]
        flow.add(i, t, first)
        flow.add(s, n + i, first)
        flow.add(i, n + i, second - first)  # viz: junction
    for u, v, p in busy:
        flow.add(n + v, u, p)
        flow.add(n + u, v, p)
    for u, v, q in rules:
        flow.add(v, u, q)
        flow.add(n + u, n + v, q)
    teams = [0] * n

    def price(i):
        total = [0, cost[i][0], sum(cost[i])][teams[i]]
        for u, v, p in busy:
            if i in (u, v):
                total += p * max(0, 2 - teams[u] - teams[v])
        for u, v, q in rules:
            if i in (u, v):
                total += q * max(0, teams[v] - teams[u])
        return total

    better = True
    while better:
        better = False
        for i in range(n):
            old, now = teams[i], price(i)
            for k in range(3):
                teams[i] = k
                if price(i) < now:
                    old, now, better = k, price(i), True
            teams[i] = old
    total = sum([0, a, a + b][k] for (a, b), k in zip(cost, teams))
    total += sum(p * max(0, 2 - teams[u] - teams[v]) for u, v, p in busy)
    return total + sum(q * max(0, teams[v] - teams[u]) for u, v, q in rules)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, r = data[:3]
    cost = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    rest = data[3 + 2 * n:]
    lines = [(rest[3 * i] - 1, rest[3 * i + 1] - 1, rest[3 * i + 2]) for i in range(m + r)]
    print(cheapest_duty(cost, lines[:m], lines[m:]))


main()
