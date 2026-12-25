import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rows = data[2:]
    now = {(r, c) for r in range(n) for c in range(m) if rows[r][c] == "S"}
    for t in range(1, 2 * n * m + 2):
        if t % 2:
            steps = ((1, 0), (-1, 0), (0, 1), (0, -1))
        else:
            steps = ((1, 1), (1, -1), (-1, 1), (-1, -1))
        now = {(r + a, c + b) for r, c in now for a, b in steps if 0 <= r + a < n and 0 <= c + b < m and rows[r + a][c + b] != "#"}
        if any(rows[r][c] == "E" for r, c in now):
            print(t)
            return
        if not now:
            break
    print(-1)


main()
