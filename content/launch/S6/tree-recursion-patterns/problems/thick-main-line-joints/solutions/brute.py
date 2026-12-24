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


def grade_of(start, left, right):
    part = [start]
    for x in part:
        if left[x] != -1:
            part.append(left[x])
        if right[x] != -1:
            part.append(right[x])
    g = {-1: 0}
    for x in reversed(part):
        a, b = g[left[x]], g[right[x]]
        if a == 0 and b == 0:
            g[x] = 1
        elif a == b:
            g[x] = a + 1
        else:
            g[x] = max(a, b)
    return g[start]


def main():
    data = sys.stdin.read().split()
    val, left, right, _ = read_tree(data, 0)
    grades = [grade_of(i, left, right) for i in range(len(val))]
    print(grades.count(grades[0]))


sys.setrecursionlimit(30000)
main()
