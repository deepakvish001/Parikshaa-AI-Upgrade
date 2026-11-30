import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    hall = [data[3 + i].decode() for i in range(n)]  # hall[i - 1][j - 1] is the seat in row i, column j
    # P[i][j] = the free seats in rows 1..i and columns 1..j. Row 0 and column 0 stay 0.
    P = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        row = hall[i - 1]
        for j in range(1, m + 1):
            seat = 1 if row[j - 1] == "." else 0  # count the free seats, not the taken ones
            P[i][j] = seat + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]  # viz: build
    pos = 3 + n
    out = []
    for _ in range(q):
        r1, c1, r2, c2 = int(data[pos]), int(data[pos + 1]), int(data[pos + 2]), int(data[pos + 3])
        pos += 4
        # Everything up to (r2, c2), minus the rows before r1, minus the columns before c1,
        # plus the corner before both, which was taken away twice.
        free = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]  # viz: query
        out.append(free)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
