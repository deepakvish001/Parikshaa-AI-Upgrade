import sys

# Up, down, left, right as (row change, column change).
DR = [-1, 1, 0, 0]
DC = [0, 0, -1, 1]


def count_lone(g):
    # A land cell is lone when none of its 4 neighbours inside the map is land.
    n = len(g)
    m = len(g[0])
    lone = 0
    for r in range(n):
        for c in range(m):
            if g[r][c] != "#":
                continue
            friends = 0
            for k in range(4):
                nr = r + DR[k]
                nc = c + DC[k]
                if 0 <= nr < n and 0 <= nc < m and g[nr][nc] == "#":
                    friends += 1
            if friends == 0:
                lone += 1  # viz: lone
    return lone


def count_border(g):
    # A cell is on the border when it is in the first or last row (n) or the first or last column (m).
    n = len(g)
    m = len(g[0])
    border = 0
    for r in range(n):
        for c in range(m):
            if g[r][c] == "#" and (r == 0 or r == n - 1 or c == 0 or c == m - 1):
                border += 1  # viz: border
    return border


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    g = [data[2 + r].decode() for r in range(n)]
    sys.stdout.write(str(count_lone(g)) + " " + str(count_border(g)) + "\n")


main()
