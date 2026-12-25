import sys
import itertools


def main():
    data = sys.stdin.read().split()
    n = int(data[1])
    options = []
    for i in range(n):
        options.append(sorted({int(data[2 + 2 * i]), int(data[3 + 2 * i])}))
    ways = 0
    for choice in itertools.product(*options):
        if len(set(choice)) == n:
            ways += 1
    print(ways % 1000000007)


main()
