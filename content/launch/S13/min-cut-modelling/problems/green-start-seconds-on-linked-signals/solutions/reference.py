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


def cheapest_timing(n, K, cost, links):
    # cost[i][x] for i = 1..n, x = 0..K; links: list of (i, j, d, w). Return the smallest sum.
    INF = 10 ** 14
    s, t = 0, n * K + 1

    def node(i, k):
        # the node of "signal i turns green at second k or later"
        if k <= 0:
            return s
        if k > K:
            return t
        return (i - 1) * K + k

    flow = Flow(n * K + 2)
    for i in range(1, n + 1):
        for x in range(K + 1):
            back = INF if 0 < x < K else 0
            flow.add(node(i, x), node(i, x + 1), cost[i][x], back)
    for i, j, d, w in links:
        for y in range(d + 1, K + 1):
            flow.add(node(j, y), node(i, y - d), w)  # viz: late
    return flow.run(s, t)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, K = data[0], data[1], data[2]
    at = 3
    cost = [[]]
    for _ in range(n):
        cost.append(data[at:at + K + 1])
        at += K + 1
    links = [tuple(data[at + 4 * i:at + 4 * i + 4]) for i in range(m)]
    print(cheapest_timing(n, K, cost, links))


main()
