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
    w = int(data[pos])
    n = len(val)
    bad = [x for x in range(n) if val[x] > w]
    best = 0
    for fixed in [-1] + bad:
        down = [0] * n
        for x in range(n - 1, -1, -1):
            if val[x] <= w or x == fixed:
                total = 1
                if left[x] != -1:
                    total += down[left[x]]
                if right[x] != -1:
                    total += down[right[x]]
                down[x] = total
        best = max(best, max(down))
    print(best)


sys.setrecursionlimit(30000)
main()
