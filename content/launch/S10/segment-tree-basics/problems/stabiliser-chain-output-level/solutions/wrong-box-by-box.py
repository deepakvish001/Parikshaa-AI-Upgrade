import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    a = d[2:2 + n]
    b = d[2 + n:2 + 2 * n]
    p = 2 + 2 * n
    for _ in range(q):
        t, i, x, y = d[p:p + 4]
        p += 4
        if t == 1:
            a[i - 1], b[i - 1] = x, y
            continue
        level = y
        for k in range(i - 1, x):
            level = level + a[k]
            if level < b[k]:
                level = b[k]
        print(level)


main()
