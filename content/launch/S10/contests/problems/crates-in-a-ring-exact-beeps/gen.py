import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
cases = []
if kind == "small":
    for _ in range(A[2]):
        n = rng.randint(3, A[3])
        cases.append((n, rng.choice([rng.randint(0, n), n, 2 * (n // 2), 2, n - 1, 0])))
elif kind == "many":
    left = 10**5
    for _ in range(A[2]):
        n = rng.randint(3, A[3])
        if n > left:
            break
        left -= n
        cases.append((n, rng.choice([2 * rng.randint(1, n // 2), n, 2 * (n // 2), 2, rng.randint(0, n)])))
elif kind == "all":
    left = 10**5
    n = 3
    while len(cases) < A[2] and n <= left:
        for k in range(0, n + 1):
            if n > left:
                break
            left -= n
            cases.append((n, k))
        n += 1
elif kind == "one":
    cases.append((A[2], A[3]))
else:
    for n in (A[2], A[3]):
        cases.append((n, 2 * (n // 2)))
print(len(cases))
for n, k in cases:
    print(n, k)
