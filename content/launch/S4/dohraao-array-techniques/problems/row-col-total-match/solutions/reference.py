import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[int(x) for x in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
    # row[i] = total of row i, col[j] = total of column j (0-based inside, printed 1-based).
    # A total can reach 2 * 10^14 in size; Python ints never overflow.
    row = [0] * n
    col = [0] * m
    for i in range(n):
        row[i] = sum(g[i])  # viz: row
    for j in range(m):
        total = 0
        for i in range(n):
            total += g[i][j]
        col[j] = total  # viz: col
    # Every cell (i, j) is a pair of 1 row total and 1 column total: compare them.
    count = 0
    for i in range(n):
        r = row[i]
        for j in range(m):
            if r == col[j]:
                count += 1  # viz: match
    sys.stdout.write(f"{count}\n")


main()
