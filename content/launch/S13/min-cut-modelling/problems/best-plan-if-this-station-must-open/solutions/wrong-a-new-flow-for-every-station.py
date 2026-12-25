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

def push_all(flow, s, t):
    # Rounds of depth-first search. Good when the flow is small: a round needs no levels.
    adj, to, cap = flow.adj, flow.to, flow.cap
    total = 0
    while True:
        before = total
        at = [0] * len(adj)
        seen = [False] * len(adj)
        seen[s] = True
        path = []
        u = s
        while True:
            if u == t:
                push = min([cap[e] for e in path])
                total += push
                for i in range(len(path) - 1, -1, -1):
                    e = path[i]
                    seen[to[e]] = False
                    cap[e] -= push
                    cap[e ^ 1] += push
                    if cap[e] == 0:
                        cut = i
                u = to[path[cut] ^ 1]
                del path[cut:]
                for e in path:
                    seen[to[e]] = True
                continue
            row, i = adj[u], at[u]
            while i < len(row) and (seen[to[row[i]]] or not cap[row[i]]):
                i += 1
            at[u] = i
            if i < len(row):
                path.append(row[i])
                u = to[row[i]]
                seen[u] = True
            elif not path:
                break
            else:
                u = to[path.pop() ^ 1]
        if total == before:
            return total


def forced_plans(n, value, needs):
    # value[1..n]; needs: list of (u, w), u needs w. Return the answers for 1..n as a list.
    INF = 10 ** 15
    s, t = 0, n + 1
    flow = Flow(n + 2)
    for i in range(1, n + 1):
        if value[i] > 0:
            flow.add(s, i, value[i])
        elif value[i] < 0:
            flow.add(i, t, -value[i])
    for u, w in needs:
        flow.add(u, w, INF)
    free = sum(x for x in value if x > 0) - flow.run(s, t)
    # keep only the nodes that can still send something to t
    alive = [False] * (n + 2)
    alive[t] = True
    todo = [t]
    while todo:
        v = todo.pop()
        for e in flow.adj[v]:
            u = flow.to[e]
            if flow.cap[e ^ 1] and not alive[u]:
                alive[u] = True
                todo.append(u)
    flow.adj = [[e for e in row if alive[flow.to[e]]] for row in flow.adj]
    answer = []
    for forced in range(1, n + 1):
        flow = Flow(n + 2)
        for i in range(1, n + 1):
            if value[i] > 0:
                flow.add(s, i, value[i])
            elif value[i] < 0:
                flow.add(i, t, -value[i])
        flow.add(s, forced, INF)
        for u, w in needs:
            flow.add(u, w, INF)
        answer.append(sum(x for x in value if x > 0) - flow.run(s, t))
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    value = [0] + data[2:2 + n]
    rest = data[2 + n:]
    needs = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]
    print(*forced_plans(n, value, needs))


main()
