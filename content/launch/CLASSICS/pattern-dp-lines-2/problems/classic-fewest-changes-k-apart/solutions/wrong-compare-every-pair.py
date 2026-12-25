import sys
from bisect import bisect_right


def fewest_changes(k, a):
    changes = 0
    for route in range(k):
        line = a[route::k]
        best = []
        for i, x in enumerate(line):
            top = 0
            for j in range(i):
                if line[j] <= x and best[j] > top:
                    top = best[j]
            best.append(top + 1)
        changes += len(line) - max(best, default=0)
    return changes


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(fewest_changes(data[1], data[2:]))


main()
