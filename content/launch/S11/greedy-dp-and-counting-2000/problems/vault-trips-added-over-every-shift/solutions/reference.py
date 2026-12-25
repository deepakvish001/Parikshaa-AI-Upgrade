import sys
from collections import deque

MOD = 1000000007


def total_carried(c, a):
    # Return the money carried, added over all shifts, modulo 1000000007.
    n = len(a)
    groups = deque()
    offset = 0
    total = 0
    for i, x in enumerate(a):
        groups.appendleft((-offset, 1))
        offset += x
        moved = 0
        many = 0
        while groups and groups[-1][0] + offset > c:
            value, count = groups.pop()
            moved += (value + offset - c) * count
            many += count
        if many:
            groups.append((c - offset, many))
        many = 0
        while groups and groups[0][0] + offset < 0:
            value, count = groups.popleft()
            moved -= (value + offset) * count
            many += count
        if many:
            groups.appendleft((-offset, many))
        total = (total + moved * (n - i)) % MOD  # viz: step
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(total_carried(data[1], data[2:]))


main()
