import sys


def read_tree(data, pos):
    # returns the values and child numbers of one tree; -1 means no child
    m = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + m]]
    val, left, right = [a[0]], [-1], [-1]
    at, i = 1, 0
    while i < len(val):
        for side in (left, right):
            if at < m:
                if a[at] != -1:
                    side[i] = len(val)
                    val.append(a[at])
                    left.append(-1)
                    right.append(-1)
                at += 1
        i += 1
    return val, left, right, pos + 1 + m


def route_to(target, left, right):
    stack = [(0, "")]
    found = ""
    while stack:
        x, way = stack.pop()
        if x == target:
            found = way
        if left[x] != -1:
            stack.append((left[x], way + "L"))
        if right[x] != -1:
            stack.append((right[x], way + "R"))
    return found


def main():
    data = sys.stdin.read().split()
    val, left, right, pos = read_tree(data, 0)
    k = int(data[pos])
    total = 0
    for x in range(len(val)):
        if left[x] == -1 and right[x] == -1:
            way = route_to(x, left, right)
            if sum(1 for i in range(1, len(way)) if way[i] != way[i - 1]) <= k:
                total += 1
    print(total)


sys.setrecursionlimit(30000)
main()
