import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    w = data[1:2 * n + 1:2]
    g = data[2:2 * n + 2:2]
    rest = data[2 * n + 1:]
    near = [[] for _ in range(n)]
    for a, b in zip(rest[::2], rest[1::2]):
        near[a - 1].append(b - 1)
        near[b - 1].append(a - 1)

    def peak(v, parent):
        kids = [(peak(c, v), g[c]) for c in near[v] if c != parent]
        best = None
        for order in itertools.permutations(kids):
            held = top = 0
            for need, keep in order:
                top = max(top, held + need)
                held += keep
            top = max(top, held + w[v])
            if best is None or top < best:
                best = top
        return best

    size, part = min((peak(r, -1), r + 1) for r in range(n))
    print(size, part)


import itertools
main()
