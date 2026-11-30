# Marks every number up to n as prime or not with a sieve (cross out the multiples of each prime),
# then checks every p from 2 to n / 2 and keeps the first pair. No trial division, no break.
import sys

n = int(sys.stdin.read().split()[0])
is_prime = [True] * (n + 1)
is_prime[0] = is_prime[1] = False
for i in range(2, n + 1):
    if is_prime[i]:
        for j in range(i * i, n + 1, i):
            is_prime[j] = False
best = None
for p in range(2, n // 2 + 1):
    if best is None and is_prime[p] and is_prime[n - p]:
        best = (p, n - p)
print(best[0], best[1])
