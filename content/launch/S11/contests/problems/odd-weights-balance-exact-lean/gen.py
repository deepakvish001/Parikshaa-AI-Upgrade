import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
cases = []
def near(n):
    s = n * n
    return rng.choice([s, -s, s - 2, 2 - s, s - 4, 4 - s, s + 2, -s - 2, s - 8, 8 - s, s - 6, 0, 1, -1, s - 1])
if kind == "small":
    for _ in range(40):
        n = rng.randint(1, 8)
        cases.append((n, rng.randint(-n * n - 3, n * n + 3)))
elif kind == "near":
    for _ in range(40):
        n = rng.randint(1, 13)
        cases.append((n, near(n)))
elif kind == "all":
    n = A[2]
    for d in range(-n * n - 2, n * n + 3, 2):
        cases.append((n, d))
elif kind == "big":
    for _ in range(10):
        n = 10000
        s = n * n
        cases.append((n, rng.randint(-s // 2, s // 2) * 2))
elif kind == "one":
    n = 100000
    cases.append((n, rng.randint(-n * n // 2, n * n // 2) * 2))
elif kind == "edge":
    n = A[2]
    s = n * n
    cases.append((n, [s, -s, s - 4, 8 - s, s - 2, 4 - s, s - 16][A[3]]))
else:  # many
    for _ in range(1000):
        n = 100
        cases.append((n, near(n)))
print(len(cases))
for n, d in cases:
    print(n, d)
