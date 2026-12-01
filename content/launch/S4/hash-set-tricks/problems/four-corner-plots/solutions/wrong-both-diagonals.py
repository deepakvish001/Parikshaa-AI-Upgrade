import sys

# Bug: it accepts any 2 pegs with different x and different y as a diagonal. Every plot has 2
# diagonals (lower-left to upper-right and upper-left to lower-right), so every plot is counted twice.
data = sys.stdin.buffer.read().split()
n = int(data[0])
pts = [(int(data[1 + 2 * p]), int(data[2 + 2 * p])) for p in range(n)]
B = 10**9 + 1
have = set(x * B + y for x, y in pts)
ans = 0
for p in range(n):
    x1, y1 = pts[p]
    for q in range(p + 1, n):
        x2, y2 = pts[q]
        if x1 != x2 and y1 != y2 and x1 * B + y2 in have and x2 * B + y1 in have:
            ans += 1
print(ans)
