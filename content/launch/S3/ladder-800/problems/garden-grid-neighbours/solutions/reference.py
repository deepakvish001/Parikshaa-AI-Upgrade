import sys

out = []
# the 8 neighbours: 3 above, 2 at the sides, 3 below
DIRS = [(-1, -1), (-1, 0), (-1, 1), (0, -1), (0, 1), (1, -1), (1, 0), (1, 1)]


def sunny(g, n, m, i, j):
    for di, dj in DIRS:
        r, c = i + di, j + dj
        # Check both sides of both indices: in Python g[-1] is the LAST row, not an error.
        if 0 <= r < n and 0 <= c < m and g[r][c] >= g[i][j]:
            return False
    return True


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n, m = int(data[pos]), int(data[pos + 1])
        g = [data[pos + 2 + k].decode() for k in range(n)]
        pos += 2 + n
        count = 0
        for i in range(n):
            for j in range(m):
                ok = sunny(g, n, m, i, j)                                      # viz: cell
                if ok:
                    count += 1
        out.append(str(count))                                                 # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
