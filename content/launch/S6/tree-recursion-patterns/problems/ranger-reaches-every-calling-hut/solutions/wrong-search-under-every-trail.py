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


def has_call(start, val, left, right):
    stack, found = [start], False
    while stack:
        x = stack.pop()
        if val[x] == 1:
            found = True
        for y in (left[x], right[x]):
            if y != -1:
                stack.append(y)
    return found


def main():
    data = sys.stdin.read().split()
    val, left, right, _ = read_tree(data, 0)
    depth = [0] * len(val)
    for x in range(len(val)):
        for y in (left[x], right[x]):
            if y != -1:
                depth[y] = depth[x] + 1
    needed = sum(1 for x in range(1, len(val)) if has_call(x, val, left, right))
    deepest = max((depth[x] for x in range(len(val)) if val[x] == 1), default=0)
    print(2 * needed - deepest)


sys.setrecursionlimit(30000)
main()
