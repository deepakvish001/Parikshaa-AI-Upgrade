import sys
from bisect import bisect_right


def fewest_changes(k, a):
    changes = 0
    for route in range(k):
        ends = []
        for x in a[route::k]:
            i = bisect_right(ends, x)
            ends[i:i + 1] = [x]  # viz: place
        changes += len(a[route::k]) - len(ends)
    return changes


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(fewest_changes(data[1], data[2:]))


main()
