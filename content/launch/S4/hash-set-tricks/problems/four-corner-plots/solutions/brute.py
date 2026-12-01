import sys

# Plainly correct: try every pair of pegs as the lower-left and upper-right corners, and look for the
# other 2 corners in the plain list of pegs. Each plot has exactly 1 such pair, so it is counted once.
data = sys.stdin.read().split()
n = int(data[0])
pts = [(int(data[1 + 2 * p]), int(data[2 + 2 * p])) for p in range(n)]
ans = 0
for x1, y1 in pts:
    for x2, y2 in pts:
        if x2 > x1 and y2 > y1 and (x1, y2) in pts and (x2, y1) in pts:
            ans += 1
print(ans)
