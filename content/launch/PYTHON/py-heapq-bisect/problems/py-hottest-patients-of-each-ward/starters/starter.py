import heapq
import sys


# Return [(ward, [names...]), ...]. readings can be read only once.
def hottest(readings, k):
    return []


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    readings = ((data[i], data[i + 1], int(data[i + 2])) for i in range(2, 2 + 3 * n, 3))
    out = [" ".join([ward] + names) for ward, names in hottest(readings, k)]
    print("\n".join(out))


main()
