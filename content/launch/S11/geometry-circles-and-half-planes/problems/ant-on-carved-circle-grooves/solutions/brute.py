import sys
from math import acos, atan2, pi, sqrt


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    c = [data[1 + 3 * i:4 + 3 * i] for i in range(n)]
    on = [[] for _ in range(n)]
    on[0].append((0.0, 0))
    on[n - 1].append((0.0, 1))
    nodes = 2
    for i in range(n):
        for j in range(i + 1, n):
            (x, y, r), (u, v, s) = c[i], c[j]
            dd = (x - u) ** 2 + (y - v) ** 2
            if not (r - s) ** 2 <= dd <= (r + s) ** 2:
                continue
            d = sqrt(dd)
            phi = atan2(v - y, u - x)
            if dd == (r - s) ** 2 or dd == (r + s) ** 2:
                turns = [(0.0 if (dd + r * r - s * s) > 0 else pi, 0.0 if (dd + s * s - r * r) > 0 else pi)]
            else:
                a = acos((dd + r * r - s * s) / (2 * d * r))
                b = acos((dd + s * s - r * r) / (2 * d * s))
                turns = [(a, -b), (-a, b)]
            for a, b in turns:
                on[i].append(((phi + a) % (2 * pi), nodes))
                on[j].append(((phi + pi + b) % (2 * pi), nodes))
                nodes += 1
    edges = []
    for i in range(n):
        for a, p in on[i]:
            for b, q in on[i]:
                gap = abs(a - b)
                edges.append((p, q, c[i][2] * min(gap, 2 * pi - gap)))
    best = [1e18] * nodes
    best[0] = 0.0
    if n == 1:
        best[1] = 0.0
    changed = True
    while changed:
        changed = False
        for p, q, w in edges:
            if best[p] + w < best[q] - 1e-9:
                best[q] = best[p] + w
                changed = True
    print("%.9f" % best[1] if best[1] < 1e17 else -1)


main()
