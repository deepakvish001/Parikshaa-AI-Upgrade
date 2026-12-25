import sys
from collections import deque

MOD = 1000000007


def total_carried(c, a):
    # Return the money carried, added over all shifts, modulo 1000000007.
    n = len(a)
    total = 0
    seen = [0]
    for x in a:
        seen.append(seen[-1] + x)
    for i in range(min(n, 2000)):
        for j in range(i + 1, n + 1):
            s = seen[j] - seen[i]
            total += max(0, s - c) + max(0, -s)
    return total % MOD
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
