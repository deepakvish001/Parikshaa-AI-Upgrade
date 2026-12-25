import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    t = [None] + [data[i:i + 3] for i in range(1, 3 * n + 1, 3)]
    lefts, leaves, rights = [], [], []
    stack = [(1, True, True)]
    while stack:
        v, on_left, on_right = stack.pop()
        value, a, b = t[v]
        if v != 1:
            if not a and not b:
                leaves.append(value)
            elif on_left:
                lefts.append(value)
            elif on_right:
                rights.append(value)
        if b:
            left_flag = on_left and v != 1 and not a
            if v == 1:
                stack.append((b, False, True))
            else:
                stack.append((b, left_flag, on_right))
        if a:
            if v == 1:
                stack.append((a, True, False))
            else:
                stack.append((a, on_left, on_right and not b))
    print(*([t[1][0]] + lefts + leaves + rights[::-1]))


main()
