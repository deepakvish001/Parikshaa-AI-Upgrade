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

def best_totals(n, gain, km, rules, grants):
    # gain[1..n], km[1..n]; rules: list of (u, v). Return the list of answers.
    INF = 10 ** 15
    s, t = 0, n + 1
    flow = Flow(n + 2)
    for i in range(1, n + 1):
        flow.add(s, i, 0)
        flow.add(i, t, 0)
    for u, v in rules:
        flow.add(u, v, INF)
    empty = flow.cap[:]

    def plan(x):
        # the best set for grant x, as its line (gains, kilometres)
        cap = flow.cap = empty[:]
        for i in range(1, n + 1):
            worth = gain[i] + km[i] * x
            if worth > 0:
                cap[4 * i - 4] = worth
            else:
                cap[4 * i - 2] = -worth
        flow.run(s, t)
        built = [s]
        seen = [False] * (n + 2)
        seen[s] = True
        for u in built:
            for e in flow.adj[u]:
                if cap[e] and not seen[flow.to[e]]:
                    seen[flow.to[e]] = True
                    built.append(flow.to[e])
        money = sum(gain[i] for i in built)
        length = sum(km[i] for i in built)  # viz: plan
        return money, length

    ahead = [1 << i for i in range(n + 1)]
    changed = True
    while changed:
        changed = False
        for u, v in rules:
            if ahead[v] & ~ahead[u]:
                ahead[u] |= ahead[v]
                changed = True
    have, money, length = 0, 0, 0
    starts, lines = [-10 ** 18], [(0, 0)]
    while True:
        pick = None
        for i in range(1, n + 1):
            if not have >> i & 1:
                new = [j for j in range(1, n + 1) if ahead[i] & ~have & 1 << j]
                more, longer = sum(gain[j] for j in new), sum(km[j] for j in new)
                if pick is None or -more * pick[1] < -pick[0] * longer:
                    pick = (more, longer, i)
        if pick is None:
            break
        have |= ahead[pick[2]]
        money += pick[0]
        length += pick[1]
        starts.append(max(starts[-1], -(pick[0] // pick[1])))
        lines.append((money, length))
    out = []
    for x in grants:
        a, b = lines[bisect_right(starts, x) - 1]
        out.append(a + b * x)
    return out
    low, high = min(grants), max(grants)
    last = plan(high)
    todo = [(low, plan(low), high, last)]
    starts, lines = [], []
    while todo:
        lo, a, hi, b = todo.pop()
        if a[0] + a[1] * hi == b[0] + b[1] * hi:
            starts.append(lo)
            lines.append(a)
            continue
        if a[0] + a[1] * lo == b[0] + b[1] * lo:
            starts.append(lo)
            lines.append(b)
            continue
        x = (a[0] - b[0]) // (b[1] - a[1])
        if x > lo:
            c = plan(x)
            if c[0] + c[1] * x > a[0] + a[1] * x:
                todo.append((x, c, hi, b))
                todo.append((lo, a, x, c))
                continue
        starts.append(lo)
        lines.append(a)
        x += 1
        if x < hi:
            c = plan(x)
            if c[0] + c[1] * x > b[0] + b[1] * x:
                todo.append((x, c, hi, b))
                continue
        starts.append(x)
        lines.append(b)
    starts.append(high)
    lines.append(last)
    answer = []
    for x in grants:
        money, length = lines[bisect_right(starts, x) - 1]
        answer.append(money + length * x)
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    gain = [0] + data[3:3 + n]
    km = [0] + data[3 + n:3 + 2 * n]
    rest = data[3 + 2 * n:]
    rules = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]
    print(*best_totals(n, gain, km, rules, rest[2 * m:]))


main()
