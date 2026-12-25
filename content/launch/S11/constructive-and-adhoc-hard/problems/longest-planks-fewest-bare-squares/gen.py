import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
cases = []


def fill(make):
    total = 0
    for _ in range(20000):
        n, m, k = make()
        if total + n * m > 200000 or len(cases) >= 2000:
            break
        total += n * m
        cases.append((n, m, k))


def windmill():
    k = rng.randint(3, 40)
    r = rng.randint(2, k - 1)
    s = rng.randint(max(1, k - r + 1), k - 1)
    n = k * rng.randint(1, 3) + r
    m = k * rng.randint(1, 3) + s
    return (n, m, k)


if kind == "tiny":
    for _ in range(A[2]):
        while True:
            n, m = rng.randint(1, 7), rng.randint(1, 7)
            if n * m <= 30:
                break
        cases.append((n, m, rng.randint(2, 5)))
elif kind == "tiny_mill":
    pool = [(5, 5, 3), (5, 6, 4), (6, 5, 4), (6, 6, 4), (4, 7, 3), (5, 3, 3), (7, 4, 3)]
    pool = [c for c in pool if c[0] * c[1] <= 30]
    cases = [rng.choice(pool) for _ in range(A[2])]
elif kind == "mixed":
    fill(lambda: (rng.randint(1, 20), rng.randint(1, 20), rng.randint(2, 8)))
elif kind == "mill":
    fill(windmill)
elif kind == "narrow":
    fill(lambda: rng.choice([(1, rng.randint(1, 500), rng.randint(2, 50)), (rng.randint(1, 500), 1, rng.randint(2, 50)), (rng.randint(1, 9), rng.randint(1, 60), rng.randint(10, 30))]))
elif kind == "one":
    cases = [(A[2], A[3], A[4])]
print(len(cases))
for c in cases:
    print(*c)
