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
    val, left, right, _ = read_tree(data, 0)
    n = len(val)
    two = [x for x in range(n) if left[x] != -1 and right[x] != -1]
    best = None
    for mask in range(1 << len(two)):
        swapped = {x for j, x in enumerate(two) if mask >> j & 1}
        heard = [0] * n
        for x in range(n):
            now = heard[x]
            kids = [y for y in (left[x], right[x]) if y != -1]
            if x in swapped:
                kids.reverse()
            for y in kids:
                now += val[y]
                heard[y] = now
        latest = max(heard)
        if best is None or latest < best:
            best = latest
    print(best)


sys.setrecursionlimit(30000)
main()
