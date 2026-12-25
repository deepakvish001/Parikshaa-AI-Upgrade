import sys


def main():
    data = sys.stdin.read().split()
    cost = [int(v) for v in data[:10]]
    lo, hi, k = int(data[10]), int(data[11]), int(data[12])

    def price(v):
        return sum(cost[int(ch)] for ch in str(v))

    total = 0
    for x in range(lo, hi + 1):
        if price(x + k) < price(x):
            total += 1
    print(total)


main()
