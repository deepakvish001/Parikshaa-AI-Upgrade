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

def cheapest_setup(n, timer, smart, corridors):
    # timer[1..n], smart[1..n]; corridors: list of (signals, price). Return the smallest total.
    own = smart[:]
    base = 0
    bends = []
    for signals, price in corridors:
        z = len(signals)
        base += price[0]
        slope = price[z] - price[z - 1]
        for v in signals:
            own[v] += slope
        for j in range(1, z):
            w = 2 * price[j] - price[j - 1] - price[j + 1]
            if w > 0:
                bends.append((signals, j, w))  # viz: bend

    def total(kind):
        cost = sum(smart[v] if kind[v] else timer[v] for v in range(1, n + 1))
        return cost + sum(price[sum(kind[v] for v in signals)] for signals, price in corridors)

    kind = [0] + [int(smart[v] < timer[v]) for v in range(1, n + 1)]
    now = total(kind)
    changed = True
    while changed:
        changed = False
        for group in [[v] for v in range(1, n + 1)] + [signals for signals, price in corridors]:
            for to in (0, 1):
                other = kind[:]
                for v in group:
                    other[v] = to
                cost = total(other)
                if cost < now:
                    kind, now, changed = other, cost, True
    return now
    s, t = 0, n + 1
    flow = Flow(n + 2 + len(bends))
    for v in range(1, n + 1):
        low = min(timer[v], own[v])
        base += low
        if timer[v] > low:
            flow.add(s, v, timer[v] - low)
        elif own[v] > low:
            flow.add(v, t, own[v] - low)
    for i, (signals, j, w) in enumerate(bends):
        helper = n + 2 + i
        flow.add(helper, t, w * j)
        for v in signals:
            flow.add(v, helper, w)
    return base + flow.run(s, t)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    timer = [0] + data[2:2 + n]
    smart = [0] + data[2 + n:2 + 2 * n]
    at = 2 + 2 * n
    corridors = []
    for _ in range(q):
        z = data[at]
        corridors.append((data[at + 1:at + 1 + z], data[at + 1 + z:at + 2 + 2 * z]))
        at += 2 + 2 * z
    print(cheapest_setup(n, timer, smart, corridors))


main()
