import sys

# Mistake: starts the walk at the top-left corner. There both moves (right and down) only make the
# number bigger, so there is no real choice: it walks right while the number is smaller, then down.
# It stops at the wrong copy of x, and it walks past x when x sits below and to the left of its path.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
a = [[int(data[2 + i * m + j]) for j in range(m)] for i in range(n)]
q = int(data[2 + n * m])
out = []
for k in range(q):
    x = int(data[3 + n * m + k])
    r, c = 0, 0
    ans = "NOT FOUND"
    while r < n and c < m:
        v = a[r][c]
        if v == x:
            ans = f"{r + 1} {c + 1}"
            break
        if v < x and c + 1 < m:
            c += 1
        else:
            r += 1
    out.append(ans)
print("\n".join(out))
