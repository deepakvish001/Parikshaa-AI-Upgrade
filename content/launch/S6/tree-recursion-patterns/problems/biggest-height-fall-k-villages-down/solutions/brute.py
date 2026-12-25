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


def main():
    data = sys.stdin.read().split()
    val, left, right, pos = read_tree(data, 0)
    k = int(data[pos])
    up = [-1] * len(val)
    for x in range(len(val)):
        for y in (left[x], right[x]):
            if y != -1:
                up[y] = x
    best = 0
    for x in range(len(val)):
        at, steps = up[x], 1
        while at != -1:
            if steps >= k and val[at] - val[x] > best:
                best = val[at] - val[x]
            at, steps = up[at], steps + 1
    print(best)


sys.setrecursionlimit(30000)
main()
