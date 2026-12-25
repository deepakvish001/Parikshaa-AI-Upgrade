import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
cases = []


def most(n, m, a, b):
    return max(0, n - a + 1) * max(0, m - b + 1)


def pick(n, m, a, b):
    top = most(n, m, a, b)
    side = rng.randint(1, max(1, min(n, m) - 1))
    k = rng.choice([rng.randint(0, top), top - rng.randint(0, 3), side * side + rng.randint(-2, 2), rng.randint(1, max(1, min(top, 30))), top + 1])
    return (n, m, a, b, max(0, min(k, 10**6)))


if kind == "all":
    n, m = A[2], A[3]
    pool = [(n, m, a, b, k) for a in range(1, n + 1) for b in range(1, m + 1) for k in range(most(n, m, a, b) + 2)]
    cases = [pool[i] for i in range(A[4], len(pool), A[5])][:60]
elif kind == "mix":
    for _ in range(A[2]):
        n, m = rng.randint(1, 4), rng.randint(1, 4)
        a, b = rng.randint(1, min(3, n + 1)), rng.randint(1, min(4, m + 1))
        cases.append((n, m, a, b, rng.randint(0, most(n, m, a, b) + 1)))
elif kind == "many":
    left = 200000
    while left > 0 and len(cases) < 500:
        n, m = rng.randint(2, A[2]), rng.randint(2, A[2])
        if n * m > left:
            break
        left -= n * m
        a = rng.randint(1, min(n, A[3]))
        b = rng.randint(1, min(m, A[3]))
        cases.append(pick(n, m, a, b))
elif kind == "one":
    cases = [tuple(A[2:7])]
print(len(cases))
for c in cases:
    print(*c)
