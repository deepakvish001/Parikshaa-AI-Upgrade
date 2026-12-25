import sys


def restore_menu(saved, side):
    # saved, side: lists of screen numbers. Return the level-by-level list.
    n = len(saved)
    where = [0] * (n + 1)
    for k, x in enumerate(side):
        where[x] = k
    left = [0] * (n + 1)
    right = [0] * (n + 1)
    stack = [(0, n, 0, 0, False)]
    at = 0
    while stack:
        lo, hi, depth, parent, is_left = stack.pop()
        x = saved[at]
        at += 1
        k = where[x]
        if parent:
            (left if is_left else right)[parent] = x  # viz: place
        a = (lo, k, depth + 1, x, True)
        b = (k + 1, hi, depth + 1, x, False)
        if depth % 2:
            a, b = b, a
        if b[0] < b[1]:
            stack.append(b)
        if a[0] < a[1]:
            stack.append(a)
    depth_of = [0] * (n + 1)
    for x in saved:
        for child in (left[x], right[x]):
            depth_of[child] = depth_of[x] + 1
    return sorted(saved, key=lambda x: depth_of[x])


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*restore_menu(data[1:n + 1], data[n + 1:]))


main()
