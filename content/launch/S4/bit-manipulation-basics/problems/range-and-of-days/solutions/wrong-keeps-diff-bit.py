import sys

# Bug: off by one bit. It finds k, the highest bit where l and r differ, but clears only the bits
# below k and takes them from r. r has bit k set, so the answer keeps bit k, which is 0 on day l.
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for i in range(q):
    l, r = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    if l == r:
        out.append(l)
        continue
    k = (l ^ r).bit_length() - 1
    out.append(r & ~((1 << k) - 1))
print("\n".join(map(str, out)))
