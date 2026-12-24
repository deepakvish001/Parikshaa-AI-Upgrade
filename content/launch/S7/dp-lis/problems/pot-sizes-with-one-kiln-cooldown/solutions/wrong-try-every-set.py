import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, s = data[0], data[1:]
    top = 0
    for mask in range(1, 1 << n):
        row = [s[i] for i in range(n) if mask >> i & 1]
        if sum(a >= b for a, b in zip(row, row[1:])) <= 1:
            top = max(top, len(row))
    print(top)


main()
