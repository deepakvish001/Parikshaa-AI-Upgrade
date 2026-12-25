import sys


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, m, a, b, x, y = data[:6]
    doors = [data[6 + 3 * i:9 + 3 * i] for i in range(m)]
    best = None
    for mask in range(1 << m):
        root = list(range(n + 1))

        def top(v):
            while root[v] != v:
                v = root[v]
            return v

        cost = 0
        for i, (u, v, c) in enumerate(doors):
            if mask >> i & 1:
                cost += c
            else:
                root[top(u)] = top(v)
        if top(a) != top(b) and top(x) != top(y) and (best is None or cost < best):
            best = cost
    print(best)


main()
