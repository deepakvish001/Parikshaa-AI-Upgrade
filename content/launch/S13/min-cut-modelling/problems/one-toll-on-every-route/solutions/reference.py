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


def cheapest_tolls(n, roads):
    # roads: list of (u, v, c), one-way from u to v. Return the smallest cost or -1.
    INF = 10 ** 15

    def visited(start, ahead):
        seen = [False] * (n + 1)
        seen[start] = True
        todo = [start]
        while todo:
            for v in ahead[todo.pop()]:
                if not seen[v]:
                    seen[v] = True
                    todo.append(v)
        return seen

    out = [[] for _ in range(n + 1)]
    into = [[] for _ in range(n + 1)]
    for u, v, c in roads:
        out[u].append(v)
        into[v].append(u)
    from_exit = visited(1, out)
    to_market = visited(n, into)
    flow = Flow(n + 1)
    for u, v, c in roads:
        if from_exit[u] and to_market[v]:
            flow.add(u, v, c, INF)  # viz: road
    answer = flow.run(1, n)
    return answer if answer < INF else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(m)]
    print(cheapest_tolls(n, roads))


main()
