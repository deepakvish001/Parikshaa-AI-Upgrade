import sys

# Wrong: best and best_c are set again for every row, so after the loop they only hold the last
# row's max. The code then prints the last row as the place of the overall max.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(x) for x in data[2 + r * m: 2 + (r + 1) * m]] for r in range(n)]
out = []
best = 0
best_c = 0
for r in range(n):
    best = g[r][0]
    best_c = 0
    for c in range(1, m):
        if g[r][c] > best:
            best = g[r][c]
            best_c = c
    out.append(f"{best} {best_c + 1}")
out.append(f"{n} {best_c + 1}")
print("\n".join(out))
