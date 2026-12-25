import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
def reach(m, k):
    total, c = 0, 1
    for i in range(1, min(m, k) + 1):
        c = c * (m - i + 1) // i
        total += c
    return total
limit = 5 * 10**6
if kind == "small":
    k, n = rng.randint(1, 5), rng.randint(1, int(A[2]))
elif kind == "edge":
    k = rng.randint(2, int(A[2]))
    m = rng.randint(1, 8)
    n = max(1, min(70, reach(m, k) + int(A[3])))
elif kind == "big":
    k, n = rng.randint(2, 100), rng.randint(10**6, limit)
elif kind == "few":
    k, n = rng.randint(2, 4), rng.randint(10**6, limit)
elif kind == "one":
    k, n = 1, rng.randint(10**6, limit)
else:
    k = int(A[2])
    m = 1
    while reach(m + 1, k) + 1 <= limit and m < 4000:
        m += 1
    n = min(limit, max(1, reach(m, k) + int(A[3])))
print(k, n)
