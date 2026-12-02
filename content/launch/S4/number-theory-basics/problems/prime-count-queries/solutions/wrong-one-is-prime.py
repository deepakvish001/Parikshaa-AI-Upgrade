import sys

# Mistake: only 0 is crossed out before the sieve, so 1 stays marked as prime
# and every answer is 1 too large.
data = sys.stdin.buffer.read().split()
q = int(data[0])
ns = [int(x) for x in data[1:1 + q]]
m = max(ns)
is_prime = [1] * (m + 1)
is_prime[0] = 0
p = 2
while p * p <= m:
    if is_prime[p]:
        is_prime[p * p::p] = [0] * len(range(p * p, m + 1, p))
    p += 1
cnt = [0] * (m + 1)
c = 0
for x in range(m + 1):
    c += is_prime[x]
    cnt[x] = c
sys.stdout.write("\n".join(str(cnt[n]) for n in ns) + "\n")
