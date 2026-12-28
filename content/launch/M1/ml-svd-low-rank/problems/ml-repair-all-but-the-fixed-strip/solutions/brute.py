import sys


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def directions(S):
    n = len(S)
    S = [r[:] for r in S]
    V = [[float(i == j) for j in range(n)] for i in range(n)]
    whole = sum(v * v for r in S for v in r)
    for _ in range(60):
        if sum(S[i][j] ** 2 for i in range(n) for j in range(n) if i != j) <= 1e-30 * whole:
            break
        for p in range(n):
            for q in range(p + 1, n):
                if S[p][q] == 0:
                    continue
                h = (S[q][q] - S[p][p]) / (2 * S[p][q])
                t = (1 if h >= 0 else -1) / (abs(h) + (h * h + 1) ** 0.5)
                c = 1 / (t * t + 1) ** 0.5
                s = t * c
                for T in (S, V):
                    for r in T:
                        a, b = r[p], r[q]
                        r[p], r[q] = c * a - s * b, s * a + c * b
                a, b = S[p], S[q]
                S[p], S[q] = [c * x - s * y for x, y in zip(a, b)], [s * x + c * y for x, y in zip(a, b)]
    order = sorted(range(n), key=lambda i: -S[i][i])
    return [[V[r][i] for r in range(n)] for i in order]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, p, k = [int(v) for v in data[at:at + 4]]
        at += 4
        root = [int(v) ** 0.5 for v in data[at:at + m]]
        at += m
        rows = []
        for i in range(m):
            rows.append([root[i] * float(v) for v in data[at:at + n]])
            at += n
        cols = [list(c) for c in zip(*rows)]
        base = []
        for c in cols[:p]:
            size = dot(c, c) ** 0.5
            for _ in range(2):
                for b in base:
                    f = dot(c, b)
                    c = [x - f * y for x, y in zip(c, b)]
            rest = dot(c, c) ** 0.5
            if rest > 1e-8 * size:
                base.append([x / rest for x in c])
        if len(base) > k:
            print("impossible")
            continue
        left = []
        for c in cols[p:]:
            for _ in range(2):
                for b in base:
                    f = dot(c, b)
                    c = [x - f * y for x, y in zip(c, b)]
            left.append(c)
        table = [[sum(c[i] * c[j] for c in left) for j in range(m)] for i in range(m)]
        extra = directions(table)[:k - len(base)]
        new, damage = [], 0.0
        for c, l in zip(cols[p:], left):
            inside = [x - y for x, y in zip(c, l)]
            for e in extra:
                f = dot(l, e)
                inside = [x + f * y for x, y in zip(inside, e)]
            damage += sum((x - y) ** 2 for x, y in zip(c, inside))
            new.append(inside)
        for i in range(m):
            print(" ".join("%.6f" % (c[i] / root[i]) for c in new))
        print("%.6f" % damage)


main()
