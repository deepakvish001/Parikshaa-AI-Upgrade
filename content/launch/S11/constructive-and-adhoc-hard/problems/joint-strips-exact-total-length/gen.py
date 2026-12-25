import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
cases = []


def limits(n):
    high = n * (n - 1) // 2
    half = (n - 1) // 2
    return high - half * (n - 1 - half), high


def near(n):
    low, high = limits(n)
    return max(0, rng.choice([low - 1, low, low, low + 1, high - 1, high, high + 1, high - (n - 2), high - (n - 1), rng.randint(low, high), rng.randint(low, high)]))


if kind == "all":
    for n in A[2:]:
        cases += [(n, S) for S in range(n * (n - 1) // 2 + 2)]
elif kind == "every":
    n = A[2]
    low, high = limits(n)
    cases = [(n, S) for S in range(low - 1, high + 2)][:1000]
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
    n, S = A[2], A[3]
    cases = [(n, S)]
print(len(cases))
for c in cases:
    print(*c)
