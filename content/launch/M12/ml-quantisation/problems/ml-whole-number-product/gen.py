import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, cells, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for i in range(t):
    if kind == "wide":
        k = 50
        n = m = cells // (2 * k)
    elif kind == "full":
        k = rng.choice([90, 150, 300])
        n = rng.randint(cells // t // k // 3, cells // t // k // 2)
        m = cells // t // k - n
    elif kind == "deep":
        n, m = rng.randint(1, 3), rng.randint(1, 3)
        k = min(4000, cells // (n + m))
    else:
        n, k, m = rng.randint(1, 5), rng.randint(1, max(1, cells // 10)), rng.randint(1, 5)
    lo, hi = -128, 127
    if kind in ("half", "low"):
        lo, hi = -9, 9
    za, zb, zo = rng.randint(lo, hi), rng.randint(lo, hi), rng.randint(lo, hi)
    if kind == "deep":
        za, zb = rng.choice([(-128, -128), (127, 127), (-128, 127)])
        lo, hi = rng.choice([(-128, -100), (100, 127), (-128, 127)])
    a = [[rng.randint(lo, hi) for _ in range(k)] for _ in range(n)]
    b = [[rng.randint(lo, hi) for _ in range(m)] for _ in range(k)]
    if kind == "half":
        mult, shift = rng.choice([1, 3, 5]), rng.randint(1, 3)
        bias = [rng.randint(-30, 30) for _ in range(m)]
    else:
        size = max(1, int(k ** 0.5) * (300 if kind == "low" else 5000)) if kind != "deep" else k * 20000
        bias = [rng.randint(-size, size) for _ in range(m)]
        mult = rng.randint(2 ** 30, 2 ** 31 - 1)
        real = rng.choice([40, 90, 200]) / size
        shift = 1
        while shift < 46 and mult / 2 ** shift > real:
            shift += 1
    out.append("%d %d %d %d %d %d %d %d" % (n, k, m, za, zb, zo, mult, shift))
    out += [" ".join(map(str, r)) for r in a] + [" ".join(map(str, r)) for r in b] + [" ".join(map(str, bias))]
print("\n".join(out))
