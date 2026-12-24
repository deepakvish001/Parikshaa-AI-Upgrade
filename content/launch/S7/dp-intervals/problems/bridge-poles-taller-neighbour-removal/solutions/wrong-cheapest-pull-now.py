import sys


def main():
    data = sys.stdin.read().split()
    row = [int(x) for x in data[1:]]
    total = 0
    while len(row) > 2:
        i = min(range(1, len(row) - 1), key=lambda k: row[k] * max(row[k - 1], row[k + 1]))
        total += row[i] * max(row[i - 1], row[i + 1])
        del row[i]
    print(total)


main()
