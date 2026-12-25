import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, target = data[0], data[1]
    val = [0] + data[2:2 + n]
    rest = data[2 + n:]
    parent = {}
    for i in range(1, n + 1):
        a, b = rest[2 * i - 2], rest[2 * i - 1]
        if a:
            parent[a] = (i, 0)
        if b:
            parent[b] = (i, 1)
    has_child = {p for p, _ in parent.values()}
    found = []
    for post in range(1, n + 1):
        if post in has_child:
            continue
        points, turns, at = [], [], post
        while at != 1:
            points.append(val[at])
            at, side = parent[at]
            turns.append(side)
        points.append(val[1])
        if sum(points) == target:
            found.append((turns[::-1], points[::-1]))
    found.sort()
    print(len(found))
    for _, points in found:
        print(*points)


main()
