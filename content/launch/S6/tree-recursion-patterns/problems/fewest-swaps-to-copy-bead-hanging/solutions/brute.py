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


def same(x, y, one, two, mask):
    if x == -1 or y == -1:
        return x == y
    val, left, right = one
    other, l2, r2 = two
    if val[x] != other[y]:
        return False
    a, b = left[x], right[x]
    if mask >> x & 1:
        a, b = b, a
    return same(a, l2[y], one, two, mask) and same(b, r2[y], one, two, mask)


def main():
    data = sys.stdin.read().split()
    val, left, right, pos = read_tree(data, 0)
    other, l2, r2, _ = read_tree(data, pos)
    best = -1
    for mask in range(1 << len(val)):
        cost = bin(mask).count("1")
        if (best == -1 or cost < best) and same(0, 0, (val, left, right), (other, l2, r2), mask):
            best = cost
    print(best)


sys.setrecursionlimit(30000)
main()
