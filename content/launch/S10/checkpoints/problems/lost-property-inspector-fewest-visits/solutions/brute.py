import sys
import itertools


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    items = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    days = sorted({day for a, b in items for day in range(a, b + 1)})
    for size in range(1, len(days) + 1):
        ways = 0
        for chosen in itertools.combinations(days, size):
            if all(any(a <= day <= b for day in chosen) for a, b in items):
                ways += 1
        if ways:
            print(size, ways % 1000000007)
            return


main()
