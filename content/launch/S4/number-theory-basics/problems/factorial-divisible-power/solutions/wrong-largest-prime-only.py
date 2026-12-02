import sys
from math import isqrt

LIMIT = 10**6
is_p = bytearray([1]) * (LIMIT + 1)
is_p[0] = is_p[1] = 0
for i in range(2, isqrt(LIMIT) + 1):
    if is_p[i]:
        is_p[i * i::i] = bytes(len(range(i * i, LIMIT + 1, i)))
primes = [i for i in range(LIMIT + 1) if is_p[i]]

data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for j in range(q):
    n, m = int(data[1 + 2 * j]), int(data[2 + 2 * j])
    x, r, big, big_e = m, isqrt(m), 1, 0
    for p in primes:
        if p > r:
            break
        if x % p == 0:
            e = 0
            while x % p == 0:
                x //= p
                e += 1
            big, big_e = p, e
            r = isqrt(x)
    if x > 1:
        big, big_e = x, 1
    # Bug: like trailing zeros (5 beats 2), it trusts only the largest prime of m
    cnt, t = 0, n
    while t:
        t //= big
        cnt += t
    out.append(cnt // big_e)
print("\n".join(map(str, out)))
