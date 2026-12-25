import sys
from bisect import bisect_right


def fewest_changes(k, a):
    changes = 0
    for route in range(k):
        ends = []
        for x in a[route::k]:
            i = bisect_right(ends, x)
            if i == len(ends):
                ends.append(x)
            else:
                ends[i] = x
            last = i  # viz: place
        changes += len(a[route::k]) - len(ends)
    return changes


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(fewest_changes(data[1], data[2:]))


main()
