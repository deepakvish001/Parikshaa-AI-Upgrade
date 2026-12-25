import sys
from math import gcd

class Net:
    def __init__(self, size):
        self.g = [[] for _ in range(size)]
        self.to = []
        self.cap = []

    def add(self, u, v, c, back=0):
        for a, b, room in ((u, v, c), (v, u, back)):
            self.g[a].append(len(self.to))
            self.to.append(b)
            self.cap.append(room)

    def run(self, s, t):
        g, to, cap, total = self.g, self.to, self.cap, 0
        while True:
            level = [-1] * len(g)
            level[s] = 0
            queue = [s]
            for u in queue:
                for e in g[u]:
                    if cap[e] and level[to[e]] < 0:
                        level[to[e]] = level[u] + 1
                        queue.append(to[e])
            if level[t] < 0:
                return total
            it = [0] * len(g)
            path, u = [], s
            while True:
                if u == t:
                    f = min(cap[e] for e in path)
                    for e in path:
                        cap[e] -= f
                        cap[e ^ 1] += f
                    total += f
                    path, u = [], s
                    continue
                row, i, deeper = g[u], it[u], level[u] + 1
                while i < len(row) and not (cap[row[i]] and level[to[row[i]]] == deeper):
                    i += 1
                it[u] = i
                if i < len(row):
                    path.append(row[i])
                    u = to[row[i]]
                elif path:
                    level[u] = -1
                    u = to[path.pop() ^ 1]
                    it[u] += 1
                else:
                    break

def best_group(n, fee, pairs):
    # fee[i] belongs to actor i + 1; pairs holds (u, v, w). Return p, q and the list of actors.
    from fractions import Fraction
    alive = set(range(1, n + 1))
    best = None
    while alive:
        d = dict.fromkeys(alive, 0)
        total = 0
        for u, v, w in pairs:
            if u in alive and v in alive:
                d[u] += w
                d[v] += w
                total += w
        key = (Fraction(total, sum(fee[v - 1] for v in alive)), len(alive))
        if best is None or key > best[0]:
            best = (key, sorted(alive))
        alive.remove(min(alive, key=lambda v: (d[v] / fee[v - 1], v)))
    return best[0][0].numerator, best[0][0].denominator, best[1]
    deg = [0] * (n + 1)
    chemistry = 0
    for u, v, w in pairs:
        deg[u] += w  # viz: pair
        deg[v] += w
        chemistry += w
    p, q = chemistry, sum(fee)
    while True:
        net = Net(n + 2)
        gain = 0
        for v in range(1, n + 1):
            score = q * deg[v] - 2 * p * fee[v - 1]
            if score > 0:
                net.add(0, v, score)
                gain += score
            else:
                net.add(v, n + 1, -score)
        for u, v, w in pairs:
            net.add(u, v, q * w, q * w)
        gain -= net.run(0, n + 1)  # viz: cut
        if gain == 0:
            break
        side = {0}
        order = [0]
        for u in order:
            for e in net.g[u]:
                if net.cap[e] and net.to[e] not in side:
                    side.add(net.to[e])
                    order.append(net.to[e])
        p = sum(w for u, v, w in pairs if u in side and v in side)
        q = sum(fee[v - 1] for v in side if v)
    reach = {n + 1}
    order = [n + 1]
    for u in order:
        for e in net.g[u]:
            if net.cap[e ^ 1] and net.to[e] not in reach:
                reach.add(net.to[e])
                order.append(net.to[e])
    group = [v for v in range(1, n + 1) if v not in reach]
    g = gcd(p, q)
    return p // g, q // g, group


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    fee = data[2:2 + n]
    rest = data[2 + n:]
    pairs = [(rest[3 * i], rest[3 * i + 1], rest[3 * i + 2]) for i in range(m)]
    p, q, group = best_group(n, fee, pairs)
    print(p, q)
    print(len(group))
    print(*group)


main()
