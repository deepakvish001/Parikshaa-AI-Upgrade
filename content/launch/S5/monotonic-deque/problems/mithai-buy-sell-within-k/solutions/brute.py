import sys

# Brute force: try every pair (i, j) with 1 <= j - i <= k.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    pos += 2
    p = [int(v) for v in data[pos:pos + n]]
    pos += n
    best = None
    for j in range(1, n):
        for i in range(max(0, j - k), j):
            if best is None or p[j] - p[i] > best:
                best = p[j] - p[i]
    out.append(str(best))
print("\n".join(out))
