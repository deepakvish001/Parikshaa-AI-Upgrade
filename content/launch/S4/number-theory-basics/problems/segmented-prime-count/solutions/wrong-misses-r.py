import sys
from math import isqrt

# Mistake: makes the window R - L boxes long instead of R - L + 1, so the number R itself is never
# looked at. When R is a prime, the count is 1 too small.
data = sys.stdin.buffer.read().split()
t = int(data[0])
ranges = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(t)]
top = isqrt(max(r for _, r in ranges))
base = bytearray([1]) * (top + 1)
base[0] = 0
if top >= 1:
    base[1] = 0
p = 2
while p * p <= top:
    if base[p]:
        base[p * p::p] = bytes(len(range(p * p, top + 1, p)))
    p += 1
primes = [x for x in range(2, top + 1) if base[x]]
out = []
for L, R in ranges:
    size = R - L
    seg = bytearray([1]) * size
    for p in primes:
        if p * p > R:
            break
        start = max(p * p, (L + p - 1) // p * p)
        if start - L < size:
            seg[start - L::p] = bytes(len(range(start - L, size, p)))
    if L == 1 and size > 0:
        seg[0] = 0
    out.append(str(seg.count(1)))
sys.stdout.write("\n".join(out) + "\n")
