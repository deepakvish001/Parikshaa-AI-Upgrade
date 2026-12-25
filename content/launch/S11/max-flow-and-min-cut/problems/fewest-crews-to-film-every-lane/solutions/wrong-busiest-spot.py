import sys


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

def fewest_crews(n, lanes):
    # lanes holds (u, v, lo, hi) with u < v. Return the fewest crews, or -1.
    into = [0] * (n + 1)
    out = [0] * (n + 1)
    for u, v, lo, hi in lanes:
        out[u] += lo
        into[v] += lo
    return max(into + out)
    source, sink = 0, n + 1
    net = Net(n + 2)
    owe = [0] * (n + 2)
    for u, v, lo, hi in lanes:
        owe[u] -= lo
        owe[v] += lo  # viz: owe
        net.add(u, v, hi - lo)
    need = 0
    for s in range(1, n + 1):
        if owe[s] > 0:
            net.add(source, s, owe[s])
            need += owe[s]
        elif owe[s] < 0:
            net.add(s, sink, -owe[s])
    back = len(net.to)
    net.add(n, 1, 10**12)
    if net.run(source, sink) < need:
        return -1
    first = net.cap[back + 1]
    net.cap[back] = net.cap[back + 1] = 0
    return first - net.run(n, 1)  # viz: less


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    lanes = [tuple(data[2 + 4 * i:6 + 4 * i]) for i in range(m)]
    print(fewest_crews(n, lanes))


main()
