import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k, S = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    pos = 4
    # P[i][j] = the rent of rows 1..i and columns 1..j. Row 0 and column 0 stay 0.
    P = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        row = data[pos:pos + m]
        pos += m
        up, cur = P[i - 1], P[i]
        run = 0  # the rent of row i, columns 1..j
        for j in range(1, m + 1):
            run += int(row[j - 1])
            cur[j] = up[j] + run  # viz: row
    # The square with top-left (r, c) ends at (r + k - 1, c + k - 1); the last top-left
    # row is n - k + 1 and the last column m - k + 1, so the ranges stop 1 later.
    count = 0
    for r in range(1, n - k + 2):
        top, bot = P[r - 1], P[r + k - 1]
        for c in range(1, m - k + 2):
            total = bot[c + k - 1] - top[c + k - 1] - bot[c - 1] + top[c - 1]
            count += 1 if total <= S else 0  # viz: square
    sys.stdout.write(f"{count}\n")


main()
