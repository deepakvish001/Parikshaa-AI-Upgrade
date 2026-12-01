import sys

# Brute force: sort a copy of each range, largest first, and read place k.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
pos = 2 + n
out = []
for _ in range(q):
    l, r, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    b = sorted(a[l - 1:r], reverse=True)
    out.append(str(b[k - 1]))
print("\n".join(out))
