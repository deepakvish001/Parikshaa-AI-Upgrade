import sys


def count_amounts(n, c):
    # Return the number of different non-zero totals.
    can = [0] * (sum(c) + 1)
    can[0] = 1
    top = 0
    for x in c:
        for s in range(top, -1, -1):
            if can[s]:
                can[s + x] = 1
        top += x  # viz: cup
    return can.count(True) - 1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(count_amounts(n, [int(x) for x in data[1:]]))


main()
