import sys

# Bug: off by one. It splits N numbers into cycles instead of the N + 1 numbers 0..N, so it counts
# the pages 0..N - 1 and misses the bits of page N itself.
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for k in range(q):
    n = int(data[1 + k])
    total = 0
    b = 0
    while (1 << b) <= n:
        half = 1 << b
        full = n >> (b + 1)
        rem = n & ((half << 1) - 1)
        total += full * half + max(0, rem - half)
        b += 1
    out.append(total)
print("\n".join(map(str, out)))
