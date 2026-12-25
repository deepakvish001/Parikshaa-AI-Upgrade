import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
top, K = 10**8, 10**5
if kind == "small":
    k = rng.randint(2, 5)
    L = rng.randint(1, 10)
    M = rng.randint(max(1, L // k), L)
elif kind == "tight":
    k = rng.randint(2, 6)
    M = rng.randint(1, 3)
    L = max(1, k * M - rng.randint(0, 2))
elif kind == "one":
    k = 1
    L = rng.randint(1, 6)
    M = max(1, L + rng.choice([-1, 0, 1]))
elif kind == "narrow":
    k = rng.randint(4, 6)
    M = rng.randint(2, 3)
    L = rng.randint(2 * M + 1, k * M)
elif kind == "large":
    k = rng.randint(K // 2, K)
    L = rng.randint(top // 2, top)
    M = rng.randint(L // 40000, L // 100)
elif kind == "long":
    k = K - rng.randint(0, 3)
    L = top - rng.randint(0, 3)
    M = rng.randint(1500, 2500)
else:
    k = K - rng.randint(0, 3)
    L = top - rng.randint(0, 3)
    M = rng.randint(top // 50000, top // 45000)
print(k, L, M)
