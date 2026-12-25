import sys
from bisect import bisect_left


def shared_stops(a, b):
    where = {x: j for j, x in enumerate(b)}
    ends = []
    for x in a:
        if x not in where:
            continue
        p = where[x]
        k = len(ends) - 1 if ends and p < ends[-1] else len(ends)
        ends[k:k + 1] = [p]  # viz: stop
    return len(ends)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    print(shared_stops(data[2:2 + n], data[2 + n:2 + n + m]))


main()
