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


def cheapest_gates(n, card, qr, companies):
    # card[1..n], qr[1..n]; companies: list of (p, q, r, stops). Return the smallest sum.
    flow = Flow(n + 2 * len(companies) + 2)
    s, t = 0, n + 2 * len(companies) + 1
    for i in range(1, n + 1):
        flow.add(s, i, qr[i])
        flow.add(i, t, card[i])
    first = n + 1
    for p, q, r, stops in companies:
        second = first + 1
        flow.add(second, first, r)
        for i in stops:
            flow.add(first, i, p)
            flow.add(i, second, q)  # viz: stop
        first += 2
    return flow.run(s, t)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    card = [0] + data[2:2 + n]
    qr = [0] + data[2 + n:2 + 2 * n]
    at = 2 + 2 * n
    companies = []
    for _ in range(m):
        p, q, r, k = data[at:at + 4]
        companies.append((p, q, r, data[at + 4:at + 4 + k]))
        at += 4 + k
    print(cheapest_gates(n, card, qr, companies))


main()
