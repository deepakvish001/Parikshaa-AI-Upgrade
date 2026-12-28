import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, kind = A[0], A[1], A[2], A[3], A[4]


def strengths(cols):
    C = [[float(v) for v in c] for c in cols]
    if len(C) > len(C[0]):
        C = [list(r) for r in zip(*C)]
    for _ in range(40):
        moved = False
        for p in range(len(C)):
            for q in range(p + 1, len(C)):
                x, y = C[p], C[q]
                g = sum(a * b for a, b in zip(x, y))
                a2, b2 = sum(a * a for a in x), sum(b * b for b in y)
                if a2 * b2 == 0 or g * g <= 1e-24 * a2 * b2:
                    continue
                moved = True
                h = (b2 - a2) / (2 * g)
                k = (1 if h >= 0 else -1) / (abs(h) + (h * h + 1) ** 0.5)
                c = 1 / (k * k + 1) ** 0.5
                s = k * c
                C[p] = [c * a - s * b for a, b in zip(x, y)]
                C[q] = [s * a + c * b for a, b in zip(x, y)]
        if not moved:
            break
    return sorted((sum(v * v for v in c) ** 0.5 for c in C), reverse=True)


def clear(rows, p, k, w):
    # the strip has a clear number of directions, and the last layer kept is clearly stronger than the next
    cols = list(zip(*[[v * f ** 0.5 for v in r] for r, f in zip(rows, w)]))
    s = strengths(cols[:p])
    if s[0] > 0 and any(1e-11 < v / s[0] < 1e-3 for v in s):
        return False
    base = []
    for c in cols[:p]:
        size = sum(v * v for v in c) ** 0.5
        c = list(c)
        for _ in range(2):
            for b in base:
                f = sum(x * y for x, y in zip(c, b))
                c = [x - f * y for x, y in zip(c, b)]
        rest = sum(v * v for v in c) ** 0.5
        if rest > 1e-8 * size:
            base.append([v / rest for v in c])
    if len(base) > k:
        return True
    left = []
    for c in cols[p:]:
        c = list(c)
        for _ in range(2):
            for b in base:
                f = sum(x * y for x, y in zip(c, b))
                c = [x - f * y for x, y in zip(c, b)]
        left.append(c)
    s = strengths(left)
    q = k - len(base)
    if q == 0 or q >= len(s) or s[0] < 1e-9:
        return True
    return s[q] < 0.95 * s[q - 1] and (s[q - 1] > 1e-3 * s[0] or s[q - 1] < 1e-10 * s[0])


def make():
    a, b = rng.randint(1 if kind == "mix" else 2, m), rng.randint(2 if kind != "copies" else min(4, n), n)
    p = rng.randint(1, b - 1) if kind != "copies" else rng.randint(2, b - 1)
    k = rng.randint(1, min(a, b))
    if kind == "strong":
        p = rng.randint(1, max(1, min(b - 1, a // 2)))
        k = min(a, b, p + rng.randint(0, 2))
    T = [[rng.randint(-9, 9) for _ in range(b)] for _ in range(a)]
    if kind == "copies":
        d = rng.randint(1, max(1, p - 1))
        for j in range(d, p):
            f = [rng.randint(-2, 2) for _ in range(d)]
            for r in T:
                r[j] = sum(x * y for x, y in zip(f, r[:d]))
        k = min(a, b, d + rng.randint(0, 2))
    if kind == "simple":
        d = rng.randint(1, 3)
        L = [[rng.randint(-3, 3) for _ in range(d)] for _ in range(a)]
        R = [[rng.randint(-3, 3) for _ in range(b)] for _ in range(d)]
        T = [[sum(L[i][l] * R[l][j] for l in range(d)) for j in range(b)] for i in range(a)]
    w = [rng.choice([1, 2, 5, 20, 100]) for _ in range(a)] if rng.random() < 0.8 else [1] * a
    return (T, p, k, w) if clear(T, p, k, w) else None


def large():
    # a strip with d directions, then q strong layers and a little noise in the right part
    p, d, q = n // 5, n // 5 - 3, 6
    F = [[rng.randint(-50, 50) for _ in range(d)] for _ in range(m)]
    L = [[rng.gauss(0, 1) for _ in range(q)] for _ in range(m)]
    R = [[rng.gauss(0, 1) * 40 for _ in range(n - p)] for _ in range(q)]
    B = [[rng.choice([-1, 0, 0, 0, 1]) for _ in range(n - p)] for _ in range(d)]
    Rc, Bc = list(zip(*R)), list(zip(*B))
    T = []
    for i in range(m):
        extra = [F[i][0] + F[i][1], F[i][2] - F[i][0], F[i][1]]
        T.append(F[i] + extra + [round(max(-1000, min(1000, sum(x * y for x, y in zip(L[i], Rc[j])) + sum(x * y for x, y in zip(F[i], Bc[j])) + rng.gauss(0, 1.5))), 1) for j in range(n - p)])
    return T, p, d + q, [rng.choice([1, 4, 9, 30, 100]) for _ in range(m)]


out = [str(t)]
for _ in range(t):
    case = None
    if kind == "full":
        case = large()
    else:
        for _ in range(60):
            case = make()
            if case:
                break
    T, p, k, w = case or ([[1, 2], [3, 4]], 1, 1, [1, 2])
    out.append("%d %d %d %d" % (len(T), len(T[0]), p, k))
    out.append(" ".join(map(str, w)))
    out += [" ".join("%g" % v for v in r) for r in T]
print("\n".join(out))
