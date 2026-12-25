import sys
from bisect import bisect_left


def shared_stops(a, b):
    where = {x: j for j, x in enumerate(b)}
    ends = []
    for x in a:
        if x not in where:
            continue
        p = where[x]
        k = bisect_left(ends, p)
        ends[k:k + 1] = [p]  # viz: stop
    return len(ends)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    print(shared_stops(data[2:2 + n], data[2 + n:2 + n + m]))


main()
