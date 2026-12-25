import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == 0:
    n = rng.randint(2, 7)
    m, k = rng.randint(0, 8), rng.randint(1, 5)
    hi = rng.choice([3, 12])
else:
    n, m, k = 20000, 20000, 20000
    hi = 10**9
print(n, m, k)
for i in range(m):
    if mode == 0:
        print(rng.randint(1, n), rng.randint(1, n), rng.randint(1, hi))
    elif i < n - 1:
        print(i + 1, i + 2, rng.randint(1, hi))
    else:
        a = rng.randint(1, n)
        print(a, min(n, a + rng.randint(1, 4)), rng.randint(1, hi))
for _ in range(k):
    print(rng.randint(1, n), rng.randint(1, n), rng.randint(1, hi))
