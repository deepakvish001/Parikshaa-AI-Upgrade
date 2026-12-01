import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    pos = 3
    # Rows and columns are 1-based: a[0][*] and a[*][0] are an empty border of zeros.
    a = [[0] * (m + 1)]
    for _ in range(n):
        a.append([0] + [int(x) for x in data[pos:pos + m]])
        pos += m
    # P[i][j] = the mangoes in rows 1..i and columns 1..j. Row 0 and column 0 stay 0.
    P = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]  # viz: build
    out = []
    for _ in range(q):
        r1, c1, r2, c2 = int(data[pos]), int(data[pos + 1]), int(data[pos + 2]), int(data[pos + 3])
        pos += 4
        # Take the big corner block, cut the strip above and the strip on the left,
        # then add back the top-left corner that was cut twice.
        total = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]  # viz: query
        out.append(total)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
