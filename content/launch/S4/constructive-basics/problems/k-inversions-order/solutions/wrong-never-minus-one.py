import sys

# Bug: never checks whether k is reachable. For k > n(n-1)/2 the greedy simply runs out of
# values and prints the reversed line, which has fewer than k pairs; the answer was -1.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for c in range(t):
    n, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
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
