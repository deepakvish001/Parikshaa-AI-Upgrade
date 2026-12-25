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

def cheapest_night(n, k, roads):
    # roads: list of (u, v, c, p). Return the smallest total.
    flow = Flow(n + 1)
    for u, v, c, p in roads:
        flow.add(u, v, c)
    marks = sorted({p for u, v, c, p in roads} | {0}, reverse=True)
    x, best, tried = 0, None, set()
    while x not in tried:
        tried.add(x)
        flow = Flow(n + 1)
        for u, v, c, p in roads:
            flow.add(u, v, c + max(p - x, 0))
        flow.run(1, n)
        side = {1}
        todo = [1]
        while todo:
            for e in flow.adj[todo.pop()]:
                if flow.cap[e] and flow.to[e] not in side:
                    side.add(flow.to[e])
                    todo.append(flow.to[e])
        closed = [(p, c) for u, v, c, p in roads if u in side and v not in side]
        closed.sort(reverse=True)
        total = sum(c for _, c in closed) + sum(p for p, _ in closed[:k])
        best = total if best is None else min(best, total)
        x = closed[k - 1][0] if len(closed) >= k else 0
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    roads = [tuple(data[3 + 4 * i:7 + 4 * i]) for i in range(m)]
    print(cheapest_night(n, k, roads))


main()
