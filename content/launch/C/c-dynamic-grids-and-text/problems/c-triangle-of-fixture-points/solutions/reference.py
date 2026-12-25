import sys


def main():
    it = iter(map(int, sys.stdin.read().split()))
    n, q = next(it), next(it)
    points = [dict() for _ in range(n)]

    def put(a, b, v):
        points[a][b] = v
        points[b][a] = v

    out = []
    for _ in range(q):
        kind = next(it)
        if kind == 1:
            a, b, v = next(it), next(it), next(it)
            put(a, b, points[a].get(b, 0) + v)
        elif kind == 2:
            a, b = next(it), next(it)
            out.append(str(points[a].get(b, 0)))
        elif kind == 3:
            out.append(str(sum(points[next(it)].values())))
        else:
            i = next(it)
            for j in [j for j in points[i] if j <= i]:
                del points[i][j]
                points[j].pop(i, None)
    out.append(" ".join(str(sum(p.values())) for p in points))
    print("\n".join(out))


main()
