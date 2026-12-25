import sys
from bisect import bisect_right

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

def count_cheap_pairs(n, lines, budgets):
    # lines: list of (w, stops), stops are 0..n-1 in riding order. Return the list of counts.
    flow = Flow(n)
    for w, stops in lines:
        for i in range(len(stops)):
            flow.add(stops[i - 1], stops[i], w)
    fresh = flow.cap
    boss = [0] * n
    price = [0] * n
    for a in range(1, n):
        flow.cap = fresh[:]
        price[a] = flow.run(a, boss[a])  # viz: cut
        side = [False] * n
        side[a] = True
        todo = [a]
        while todo:
            for e in flow.adj[todo.pop()]:
                if flow.cap[e] and not side[flow.to[e]]:
                    side[flow.to[e]] = True
                    todo.append(flow.to[e])
        for b in range(a + 1, n):
            if side[b] and boss[b] == boss[a]:
                boss[b] = a
    # join the tree edges from the dearest to the cheapest
    group = list(range(n))
    size = [1] * n

    def root(x):
        while group[x] != x:
            x = group[x]
        return x

    steps = []
    for a in sorted(range(1, n), key=lambda i: -price[i]):
        x, y = root(a), root(boss[a])
        if size[x] < size[y]:
            x, y = y, x
        steps.append((price[a], 2 * size[x] * size[y]))
        group[y] = x
        size[x] += size[y]
    steps.reverse()
    prices = [p for p, _ in steps]
    upto = [0]
    for _, pairs in steps:
        upto.append(upto[-1] + pairs)
    return [upto[bisect_right(prices, x)] for x in budgets]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    at = 3
    lines = []
    for _ in range(m):
        w, k = data[at:at + 2]
        lines.append((w, [x - 1 for x in data[at + 2:at + 2 + k]]))
        at += 2 + k
    print(*count_cheap_pairs(n, lines, data[at:at + q]))


main()
