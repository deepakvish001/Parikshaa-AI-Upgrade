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


def alike(a, b, left, right):
    if a == -1 or b == -1:
        return a == b
    same = alike(left[a], left[b], left, right) and alike(right[a], right[b], left, right)
    if same:
        return True
    return alike(left[a], right[b], left, right) and alike(right[a], left[b], left, right)


def main():
    data = sys.stdin.read().split()
    val, left, right, _ = read_tree(data, 0)
    n = len(val)
    size = [1] * n
    for x in range(n - 1, -1, -1):
        for y in (left[x], right[x]):
            if y != -1:
                size[x] += size[y]
    best = 0
    for i in range(n):
        for j in range(i + 1, n):
            if alike(i, j, left, right):
                best = max(best, size[i], size[j])
    print(best)


sys.setrecursionlimit(30000)
main()
