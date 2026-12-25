import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
def some(k):
    return rng.sample(range(1, n + 1), k)
w = arr(n, 1, 20)
tests = [(rng.randint(1, 20), some(rng.randint(1, n))) for _ in range(m)]
if kind == "single":
    tests = [(rng.randint(1, 20), [t]) for t in range(1, n + 1)][:m]
    rng.shuffle(tests)
elif kind == "bits":
    tests = []
    for b in range(4):
        s = [t for t in range(1, n + 1) if (t - 1) >> b & 1]
        if s:
            tests.append((rng.randint(20, 30), s))
    while len(tests) < m:
        tests.append((rng.randint(15, 60), some(rng.randint(1, max(1, n // 4)))))
elif kind == "twin":
    a, b = some(2) if n >= 2 else (1, 1)
    tests = []
    for _ in range(m):
        s = [t for t in some(rng.randint(1, n)) if t != b]
        if a in s:
            s.append(b)
        tests.append((rng.randint(1, 20), s or ([a, b] if n >= 2 else [1])))
elif kind == "skew":
    w = [min(10**6, 2 ** rng.randint(0, 19)) for _ in range(n)]
elif kind == "equal":
    w = [rng.randint(1, 5)] * n
    tests = [(3, some(rng.randint(1, n))) for _ in range(m)]
elif kind == "trap":
    w = arr(n, 1, 3)
    w[rng.randrange(n)] = 200
    tests = [(rng.randint(8, 10), [t]) for t in range(1, n + 1)][:m]
    while len(tests) < m:
        tests.append((rng.randint(5, 7), some(max(1, n // 2))))
    rng.shuffle(tests)
elif kind in ("huge", "hugeskew"):
    w = arr(n, 9 * 10**5, 10**6)
    if kind == "hugeskew":
        w = [10**6 if i % 3 == 0 else rng.randint(1, 100) for i in range(n)]
    tests = [(rng.randint(9 * 10**5, 10**6), [t]) for t in range(1, n + 1)][:m]
    while len(tests) < m:
        tests.append((rng.randint(5 * 10**5, 10**6), some(max(1, n // 2))))
elif kind == "bigsets":
    tests = [(rng.randint(1, 20), some(max(1, n - rng.randint(0, 2)))) for _ in range(m)]
tests = tests[:m]
print(n, len(tests))
print(*w)
for price, s in tests:
    print(price, len(s), *s)
