import sys

# The 4 neighbours: up, down, left, right.
dr = [-1, 1, 0, 0]
dc = [0, 0, -1, 1]


def mark_counts(g):
    # Return a new grid: every '.' becomes the number of mines among its 4 neighbours, '*' stays.
    n = len(g)
    m = len(g[0])
    result = []
    for r in range(n):
        row = list(g[r])
        for c in range(m):
            if g[r][c] == "*":
                continue
            mines = 0
            for k in range(4):
                nr = r + dr[k]
                nc = c + dc[k]
                if nr < 0 or nr >= n or nc < 0 or nc >= m:
                    continue
                if g[nr][nc] == "*":
                    mines += 1
            row[c] = str(mines)  # viz: mark
        result.append("".join(row))
    return result


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    g = data[2:2 + n]
    sys.stdout.write("\n".join(mark_counts(g)) + "\n")


main()
