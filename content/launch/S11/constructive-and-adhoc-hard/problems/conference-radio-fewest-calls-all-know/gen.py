import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]


def one(n, k):
    return (n, k)


cases = []
if kind == "tiny":
    for _ in range(A[2]):
        k = rng.randint(2, 8)
        n = rng.randint(1, 6)
        cases.append((n, k))
elif kind == "all":
    cases = [(n, k) for k in range(2, 8) for n in range(1, 7)]
elif kind == "square":
    total = 0
    while True:
        k = rng.randint(2, 30)
        n = max(1, k * k + rng.randint(-3, 3))
        if total + n > 30000:
            break
        total += n
        cases.append((n, k))
elif kind == "small_last":
    total = 0
    while True:
        k = rng.randint(3, 60)
        r = rng.randint(2, k)
        s = rng.choice([1, max(1, k - r + 1), min(k, k - r + 2)])
        n = (r - 1) * k + s
        if total + n > 30000 or len(cases) >= 3000:
            break
        total += n
        cases.append((n, k))
elif kind == "mixed":
    total = 0
    while len(cases) < 3000:
        k = rng.choice([2, 3, 4, rng.randint(5, 40), rng.randint(2, 300)])
        n = rng.randint(1, 300)
        if total + n > 30000:
            break
        total += n
        cases.append((n, k))
elif kind == "one":
    cases = [(A[2], A[3])]
print(len(cases))
for n, k in cases:
    print(n, k)
