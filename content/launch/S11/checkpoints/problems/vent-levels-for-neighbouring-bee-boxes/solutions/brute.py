import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, m, k, d = data[:4]
    p = [data[4 + i * k:4 + (i + 1) * k] for i in range(n)]
    rest = data[4 + n * k:]
    walls = [(rest[3 * i] - 1, rest[3 * i + 1] - 1, rest[3 * i + 2]) for i in range(m)]
    best = [None]
    level = [0] * n

    def choose(i, total):
        if best[0] is not None and total >= best[0]:
            return
        if i == n:
            best[0] = total
            return
        for j in range(k):
            level[i] = j
            extra = p[i][j]
            ok = True
            for u, v, w in walls:
                if max(u, v) == i:
                    gap = abs(level[u] - level[v])
                    if gap > d:
                        ok = False
                        break
                    extra += w * gap
            if ok:
                choose(i + 1, total + extra)

    choose(0, 0)
    print(best[0])


main()
