import sys

# Plainly correct: try every pair i < j from different stalls and keep the smallest total.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    n = int(data[pos])
    a = [int(v) for v in data[pos + 1:pos + 1 + n]]
    c = [int(v) for v in data[pos + 1 + n:pos + 1 + 2 * n]]
    pos += 1 + 2 * n
    best = None
    for i in range(n):
        for j in range(i + 1, n):
            if c[i] != c[j] and (best is None or a[i] + a[j] < best):
                best = a[i] + a[j]
    lines.append(str(best) if best is not None else "-1")
print("\n".join(lines))
