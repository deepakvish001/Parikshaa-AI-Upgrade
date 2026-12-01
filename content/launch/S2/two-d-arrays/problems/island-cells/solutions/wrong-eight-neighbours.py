import sys

# Wrong: looks at all 8 cells around, diagonals too. A land cell that touches land only at a
# corner is then not counted as lone, but the problem uses the 4 side neighbours only.
DR = [-1, -1, -1, 0, 0, 1, 1, 1]
DC = [-1, 0, 1, -1, 1, -1, 0, 1]


def count_lone(g):
    n, m = len(g), len(g[0])
    lone = 0
    for r in range(n):
        for c in range(m):
            if g[r][c] != "#":
                continue
            friends = 0
            for k in range(8):
                nr, nc = r + DR[k], c + DC[k]
                if 0 <= nr < n and 0 <= nc < m and g[nr][nc] == "#":
                    friends += 1
            if friends == 0:
                lone += 1
    return lone


def count_border(g):
    n, m = len(g), len(g[0])
    return sum(1 for r in range(n) for c in range(m)
               if g[r][c] == "#" and (r == 0 or r == n - 1 or c == 0 or c == m - 1))


data = sys.stdin.read().split()
n = int(data[0])
g = data[2:2 + n]
print(count_lone(g), count_border(g))
