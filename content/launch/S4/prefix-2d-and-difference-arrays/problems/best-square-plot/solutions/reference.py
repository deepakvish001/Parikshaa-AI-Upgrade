import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    pos = 3
    # Rows and columns are 1-based: a[0][*] and a[*][0] are an empty border of zeros.
    a = [[0] * (m + 1)]
    for _ in range(n):
        a.append([0] + [int(x) for x in data[pos:pos + m]])
        pos += m
    # P[i][j] = the total of rows 1..i and columns 1..j. Row 0 and column 0 stay 0.
    P = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]  # viz: build
    # The square with top-left (r, c) ends at (r + k - 1, c + k - 1). The first one is at (1, 1),
    # and it is the starting best: a real square, not 0, because every total can be negative.
    best = P[k][k]
    br, bc = 1, 1
    # The last top-left row is n - k + 1 and the last column m - k + 1, so the ranges stop 1 later.
    for r in range(1, n - k + 2):
        for c in range(1, m - k + 2):
            r2, c2 = r + k - 1, c + k - 1
            total = P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1]  # viz: square
            if total > best:  # strictly larger: on a tie the earlier row, then column, stays
                best = total
                br, bc = r, c  # viz: better
    sys.stdout.write(f"{best} {br} {bc}\n")


main()
