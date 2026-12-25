import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    up = [0, 0] + d[2:n + 1]
    is_open = [0] * (n + 1)
    for k in range(q):
        t, v = d[n + 1 + 2 * k], d[n + 2 + 2 * k]
        if t == 1:
            is_open[v] = 1 - is_open[v]
        else:
            total = 0
            while v != 1:
                total += is_open[v]
                v = up[v]
            print(total)


main()
