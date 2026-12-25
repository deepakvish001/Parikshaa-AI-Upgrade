import sys

from itertools import islice
~ def pairs(readings):
    # TODO: your code here (a generator)
    yield from ()
~ def first_climbs(readings, limit, k):
    # TODO: your code here
    return []


taken = 0


def trolley(heights):
    global taken
    for h in heights:
        taken += 1
        yield h


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit, k = data[0], data[1], data[2]
    found = first_climbs(trolley(data[3:3 + n]), limit, k)
    print(len(found), taken)
    for a, b in found:
        print(a, b)


main()
