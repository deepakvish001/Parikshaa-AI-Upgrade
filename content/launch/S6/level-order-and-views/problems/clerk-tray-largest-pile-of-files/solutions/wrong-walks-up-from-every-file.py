import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    a = [int(v) for v in data[1:m + 1]]
    rest = [int(v) for v in data[m + 1:]]
    val, left, right = [a[0]], [-1], [-1]
    at, i = 1, 0
    while i < len(val):
        for side in (left, right):
            if at < m and a[at] != -1:
                side[i] = len(val)
                val.append(a[at])
                left.append(-1)
                right.append(-1)
            at += 1
        i += 1
    n = len(val)

    up = [-1] * n
    is_left = [0] * n
    for u in range(n):
        if left[u] != -1:
            up[left[u]] = u
            is_left[left[u]] = 1
        if right[u] != -1:
            up[right[u]] = u
    size = []
    for u in range(n):
        count, at = 1, u
        while at != 0:
            count += is_left[at]
            at = up[at]
        size.append(count)
    order, stack = [], [0]
    while stack:
        u = stack.pop()
        order.append(u)
        for child in (right[u], left[u]):
            if child != -1:
                stack.append(child)
    best = max(size)
    print(best, next(val[u] for u in order if size[u] == best))


main()
