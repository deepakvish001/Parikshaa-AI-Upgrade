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

def cheapest_separation(n, doors, a, b, x, y):
    # doors holds (u, v, c). Return the smallest total cost.
    huge = 10**15
    total, left = 0, list(doors)
    for s, t in ((a, b), (x, y)):
        net = Net(n + 2)
        for u, v, c in left:
            net.add(u, v, c, c)
        total += net.run(s, t)
        reach = {s}
        order = [s]
        for u in order:
            for e in net.g[u]:
                if net.cap[e] and net.to[e] not in reach:
                    reach.add(net.to[e])
                    order.append(net.to[e])
        left = [d for d in left if (d[0] in reach) == (d[1] in reach)]
    return total
    best = 4 * huge
    for near, far in ((x, y), (y, x)):
        net = Net(n + 2)
        for i, (u, v, c) in enumerate(doors):
            net.add(u, v, c, c)  # viz: door
        net.add(0, a, huge)
        net.add(0, near, huge)
        net.add(b, n + 1, huge)
        net.add(far, n + 1, huge)
        best = min(best, net.run(0, n + 1))  # viz: side
    return best


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, m, a, b, x, y = data[:6]
    doors = [(data[6 + 3 * i], data[7 + 3 * i], data[8 + 3 * i]) for i in range(m)]
    print(cheapest_separation(n, doors, a, b, x, y))


main()
