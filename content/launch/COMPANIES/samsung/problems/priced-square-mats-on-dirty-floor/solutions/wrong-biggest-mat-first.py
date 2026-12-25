import sys

data = sys.stdin.read().split()
n = int(data[0])
price = [int(x) for x in data[1:4]]
g = data[4:]
used = set()
total = 0
for r in range(n):
    for c in range(n):
        if g[r][c] == "x" and (r, c) not in used:
            for k in (3, 2, 1):
                cells = [(i, j) for i in range(r, r + k) for j in range(c, c + k)]
                if price[k - 1] and r + k <= n and c + k <= n and all(g[i][j] != "#" and (i, j) not in used for i, j in cells):
                    used.update(cells)
                    total += price[k - 1]
                    break
            else:
                print(-1)
                sys.exit()
print(total)
