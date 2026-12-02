import sys
from math import isqrt

# Mistake: divides by the sieved primes up to sqrt(x) and stops. The leftover prime above
# sqrt(x) (97 in 97, 13 in 91, the whole number when x is a large prime) is never printed.
data = sys.stdin.buffer.read().split()
q = int(data[0])
xs = [int(t) for t in data[1:1 + q]]
lim = max(2, isqrt(max(xs)))
is_p = bytearray([1]) * (lim + 1)
is_p[0] = is_p[1] = 0
for i in range(2, isqrt(lim) + 1):
    if is_p[i]:
        is_p[i * i::i] = bytes(len(range(i * i, lim + 1, i)))
primes = [i for i in range(lim + 1) if is_p[i]]
out = []
for x in xs:
    r = isqrt(x)
    hits = [p for p in primes if p <= r and x % p == 0]
    parts, d = [], 1
    for p in hits:
        e = 0
        while x % p == 0:
            x //= p
            e += 1
        parts.append(f"{p}^{e}")
        d *= e + 1
    out.append(" ".join([str(d)] + parts))
print("\n".join(out))
