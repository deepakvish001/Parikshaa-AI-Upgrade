import sys

# Bug: treats the largest count as out of reach. It prints -1 when k is exactly n(n-1)/2,
# but the reversed line n, n-1, ..., 1 has exactly that many pairs.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for c in range(t):
    n, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
    if k >= n * (n - 1) // 2:
        out.append("-1")
        continue
    line = []
    m, rest = n, k
    while m > 0 and rest >= m - 1:
        rest -= m - 1
        line.append(m)
        m -= 1
    if m > 0:
        line.append(rest + 1)
        line.extend(v for v in range(1, m + 1) if v != rest + 1)
    out.append(" ".join(map(str, line)))
sys.stdout.write("\n".join(out) + "\n")
