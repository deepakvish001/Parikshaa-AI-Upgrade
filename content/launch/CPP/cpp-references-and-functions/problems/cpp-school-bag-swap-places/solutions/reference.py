import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    row = data[2:2 + n]
    swaps = 0
    pairs = data[2 + n:]
    for k in range(q):
        i, j = pairs[2 * k] - 1, pairs[2 * k + 1] - 1
        if row[i] > row[j]:
            row[i], row[j] = row[j], row[i]
            swaps += 1
    print(swaps)
    print(*row)


main()
