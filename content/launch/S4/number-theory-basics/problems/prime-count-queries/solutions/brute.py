import sys

# Plainly correct: a plain sieve up to the largest n that crosses out 2p, 3p, ... for every
# prime p (no p * p shortcut), then each query adds up the flags of 1..n again.
data = sys.stdin.read().split()
q = int(data[0])
ns = [int(x) for x in data[1:1 + q]]
m = max(ns)
prime = [False, False] + [True] * (m - 1)
for p in range(2, m + 1):
    if prime[p]:
        for j in range(2 * p, m + 1, p):
            prime[j] = False
out = []
for n in ns:
    out.append(str(sum(prime[1:n + 1])))
print("\n".join(out))
