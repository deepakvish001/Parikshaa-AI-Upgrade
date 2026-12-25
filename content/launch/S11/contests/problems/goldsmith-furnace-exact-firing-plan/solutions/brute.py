import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, lo, hi, c = data[:5]
    v = data[5:]
    none = -10**18
    table = [[0] * (n + 1)]
    for used in range(1, k + 1):
        row = [none] * (n + 1)
        for i in range(1, n + 1):
            row[i] = row[i - 1]
            for size in range(lo, min(hi, i) + 1):
                start = i - size
                if used == 1:
                    before = 0
                else:
                    before = table[used - 1][start - c] if start >= c else none
                if before > none:
                    row[i] = max(row[i], before + sum(v[start:i]))
        table.append(row)
    print(table[k][n] if table[k][n] > none else "impossible")


main()
