import sys


def main():
    n, p = (int(x) for x in sys.stdin.read().split())
    row = [1]
    for _ in range(n):
        row = [1] + [(row[j] + row[j + 1]) % p for j in range(len(row) - 1)] + [1]
    counts = [0] * p
    for value in row:
        counts[value] += 1
    print(*counts)


main()
