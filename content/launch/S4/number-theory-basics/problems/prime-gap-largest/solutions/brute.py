import sys

# For every query separately: sieve up to n with plain loops, list the primes, and scan the
# neighbouring pairs from left to right, keeping the first pair with the largest gap.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for t in range(q):
    n = int(data[1 + t])
    is_p = [True] * (n + 1)
    primes = []
    for x in range(2, n + 1):
        if is_p[x]:
            primes.append(x)
            for m in range(x * x, n + 1, x):
                is_p[m] = False
    best = None
    for i in range(1, len(primes)):
        g = primes[i] - primes[i - 1]
        if best is None or g > best[0]:
            best = (g, primes[i - 1], primes[i])
    out.append("-1" if best is None else f"{best[0]} {best[1]} {best[2]}")
print("\n".join(out))
