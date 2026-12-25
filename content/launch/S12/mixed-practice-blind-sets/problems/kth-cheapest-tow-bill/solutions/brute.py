import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[:2]
    w = data[2:]
    bills = []
    for l in range(n):
        total = 0
        for r in range(l, n):
            total += w[r]
            bills.append((r - l + 1) * total)
    bills.sort()
    print(bills[k - 1])


main()
