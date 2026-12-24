import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = data[2 + 3 * i:5 + 3 * i]
        out[u].append((v, w))
    best = [None]

    def go(x, seen, total):
        if x == n:
            if best[0] is None or total < best[0]:
                best[0] = total
            return
        for v, w in out[x]:
            if v not in seen:
                go(v, seen | {v}, total + w)

    go(1, {1}, 0)
    print("unreachable" if best[0] is None else best[0])


main()
