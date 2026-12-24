import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, f = data[:2]
    rows = (data[2:2 + n], data[2 + n:])
    best = 0
    for mask in range(1 << n):
        total = 0
        for i in range(n):
            here = mask >> i & 1
            total += rows[here][i]
            if i and here != (mask >> (i - 1) & 1):
                total -= f
        best = max(best, total)
    print(best)


main()
