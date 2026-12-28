import sys
from fractions import Fraction


def mean(v):
    return Fraction(sum(v)) / len(v)


def spread(groups):
    total = Fraction(0)
    for g in groups:
        mid = mean(g)
        total += sum((v - mid) ** 2 for v in g) / (len(g) - 1) / len(g)
    return total


def solve(a, b):
    k = len(b)
    rows = [a[i] + [b[i]] for i in range(k)]
    for c in range(k):
        pick = next((r for r in range(c, k) if rows[r][c] != 0), None)
        rows[c], rows[pick] = rows[pick], rows[c]
        rows[c] = [v / rows[c][c] for v in rows[c]]
        for r in range(k):
            if r != c:
                rows[r] = [v - rows[r][c] * w for v, w in zip(rows[r], rows[c])]
    return [row[k] for row in rows]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, k = data[at], data[at + 1]
        at += 2
        people = [data[at + i * (k + 2):at + (i + 1) * (k + 2)] for i in range(n)]
        at += n * (k + 2)
        groups = [[p[1:] for p in people if p[0] == g] for g in (0, 1)]
        near = []
        for g in groups:
            mid = [mean([p[j] for p in g]) for j in range(k + 1)]
            near += [[p[j] - mid[j] for j in range(k + 1)] for p in g]
        used = [j for j in range(1, k + 1) if any(p[j] != 0 for p in near)]
        theta = solve([[sum(p[i] * p[j] for p in near) for j in used] for i in used], [sum(p[i] * p[0] for p in near) for i in used])
        overall = [mean([p[j + 1] for p in people]) for j in used]
        calm = [[p[0] - sum(w * (p[j] - m) for w, j, m in zip(theta, used, overall)) for p in g] for g in groups]
        plain = spread([[p[0] for p in g] for g in groups])
        after = spread(calm)
        print("%.9f %.9f %.9f" % (mean(calm[1]) - mean(calm[0]), float(after) ** 0.5, 1 - after / plain if plain else 0))


main()
