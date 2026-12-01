import sys

# The 4 neighbours: up, down, left, right.
dr = [-1, 1, 0, 0]
dc = [0, 0, -1, 1]


def neighbour_sums(g):
    # Return a new grid: s[r][c] is the sum of the neighbours of (r, c) inside the grid, not the cell itself.
    n = len(g)
    m = len(g[0])
    s = [[0] * m for _ in range(n)]
    for r in range(n):
        for c in range(m):
            total = 0
            for k in range(4):
                nr = r + dr[k]
                nc = c + dc[k]
                if nr < 0 or nr >= n or nc < 0 or nc >= m:
                    continue
                total += g[nr][nc]
            s[r][c] = total  # viz: write
    return s


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = []
    k = 2
    for r in range(n):
        g.append([int(x) for x in data[k:k + m]])
        k += m
    s = neighbour_sums(g)
    sys.stdout.write("\n".join(" ".join(map(str, row)) for row in s) + "\n")


main()
