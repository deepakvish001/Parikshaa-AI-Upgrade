import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
cases = []


def most(n):
    return n * (n - 1) // 2


def near(n):
    m = most(n)
    return max(0, rng.choice([0, 1, 2, m, m - 1, m - 2, m + 1, most(n - 1) - 1, most(n - 1), most(n - 1) + 1, 2 * n - 3, rng.randint(0, m), rng.randint(0, m)]))


if kind == "all":
    for n in A[2:]:
        cases += [(n, K) for K in range(most(n) + 2)]
elif kind == "every":
    n = A[2]
    cases = [(n, K) for K in range(most(n) + 2)][:1000]
elif kind == "mix":
    for _ in range(A[2]):
        n = rng.randint(1, 8)
        cases.append((n, near(n)))
elif kind == "many":
    left = 10**5
    while left > 0 and len(cases) < 1000:
        n = min(left, rng.randint(1, A[2]))
        cases.append((n, near(n)))
        left -= n
elif kind == "one":
    n, K = A[2], A[3]
    cases = [(n, K)]
print(len(cases))
for c in cases:
    print(*c)
