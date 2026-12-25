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


def cordon_questions(n, roads, questions):
    # roads: list of (u, v, c); questions: list of (u, v). Return the list of answers.
    flow = Flow(n + 1)
    for u, v, c in roads:
        flow.add(u, v, c)
    flow.run(1, n)
    ahead = [[flow.to[e] for e in row if flow.cap[e]] for row in flow.adj]
    reach = [None] * (n + 1)
    for start in range(1, n + 1):
        seen = [0] * (n + 1)
        seen[start] = 1
        todo = [start]
        while todo:
            for v in ahead[todo.pop()]:
                if not seen[v]:
                    seen[v] = 1
                    todo.append(v)
        reach[start] = seen
    verdict = []
    def search(start):
        seen = [0] * (n + 1)
        seen[start] = 1
        todo = [start]
        while todo:
            for v in ahead[todo.pop()]:
                if not seen[v]:
                    seen[v] = 1
                    todo.append(v)
        return seen

    for u, v in questions:
        a, b, c = search(u), search(1), search(v)
        never = a[v] + b[v] + a[n]
        always = b[u] * c[n]
        verdict.append("NEVER" if never else "ALWAYS" if always else "SOMETIMES")  # viz: ask
    return verdict


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    roads = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(m)]
    rest = data[3 + 3 * m:]
    questions = [(rest[2 * i], rest[2 * i + 1]) for i in range(q)]
    print("\n".join(cordon_questions(n, roads, questions)))


main()
