import sys
from math import isqrt

# Mistake: never removes 1 from the window. 1 is not crossed by any prime, so a window that starts
# at L = 1 counts 1 as a prime.
data = sys.stdin.buffer.read().split()
t = int(data[0])
ranges = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(t)]
top = isqrt(max(r for _, r in ranges))
base = bytearray([1]) * (top + 1)
p = 2
while p * p <= top:
    if base[p]:
        base[p * p::p] = bytes(len(range(p * p, top + 1, p)))
    p += 1
primes = [x for x in range(2, top + 1) if base[x]]
out = []
for L, R in ranges:
    seg = bytearray([1]) * (R - L + 1)
    for p in primes:
        if p * p > R:
            break
        start = max(p * p, (L + p - 1) // p * p)
        if start <= R:
            seg[start - L::p] = bytes((R - start) // p + 1)
    out.append(str(seg.count(1)))
sys.stdout.write("\n".join(out) + "\n")
