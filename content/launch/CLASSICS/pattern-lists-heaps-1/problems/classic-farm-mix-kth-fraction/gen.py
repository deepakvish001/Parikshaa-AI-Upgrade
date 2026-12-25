import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, pool, want = A[1], A[2], A[3]
top = 10**6
flag = bytearray([1]) * (top + 1)
flag[0] = flag[1] = 0
for p in range(2, 1001):
    if flag[p]:
        flag[p * p::p] = bytearray(len(range(p * p, top + 1, p)))
primes = [p for p in range(2, top + 1) if flag[p]]
if pool == "first":
    chosen = primes[:n - 1]
elif pool == "tiny":
    chosen = rng.sample(primes[:25], n - 1)
elif pool == "close":
    chosen = primes[-(n - 1):]
else:
    chosen = rng.sample(primes, n - 1)
pairs = min(n * (n - 1) // 2, 200000)
if want == "one":
    k = 1
elif want == "max":
    k = pairs
elif want == "high":
    k = rng.randint(max(1, pairs * 3 // 4), pairs)
elif want == "low":
    k = rng.randint(1, min(pairs, n))
else:
    k = rng.randint(1, pairs)
print(n, k)
print(1, *sorted(chosen))
