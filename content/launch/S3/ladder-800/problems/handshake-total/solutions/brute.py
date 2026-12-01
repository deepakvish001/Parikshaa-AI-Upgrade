import sys

# Plainly correct, and independent of the reference formula.
# Small leagues: list every pair of teams (i, j) with i < j and count it unless both
# are block teams (teams 0 .. m-1). Big leagues: count by kind of pair instead:
# both teams outside the block, or 1 inside and 1 outside.
data = sys.stdin.read().split()
t = int(data[0])
lines = []
for tc in range(t):
    n, m = int(data[1 + 2 * tc]), int(data[2 + 2 * tc])
    if n <= 300:
        matches = 0
        for i in range(n):
            for j in range(i + 1, n):
                if not (i < m and j < m):
                    matches += 1
    else:
        k = n - m
        matches = k * (k - 1) // 2 + m * k
    lines.append(str(matches))
print("\n".join(lines))
