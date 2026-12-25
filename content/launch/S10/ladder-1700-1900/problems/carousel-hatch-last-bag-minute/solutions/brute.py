import sys
from itertools import product


def main():
    data = sys.stdin.read().split()
    n, size, k = int(data[0]), int(data[1]), int(data[2])
    p = [int(x) for x in data[3:]]
    best = None
    # a moved bag never needs a stop numbered n or higher: one of the first n stops is as good
    spots = [sorted(set(range(min(size, n))) | {x}) for x in p]
    for place in product(*spots):
        if sum(1 for a, b in zip(place, p) if a != b) > k:
            continue
        held = {}
        last = 0
        for stop in place:
            last = max(last, stop + held.get(stop, 0) * size)
            held[stop] = held.get(stop, 0) + 1
        if best is None or last < best:
            best = last
    print(best)


main()
