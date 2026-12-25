import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    rate = d[2:2 + n]
    units = [0] * n
    at = 2 + n
    for _ in range(q):
        t, l, r = d[at:at + 3]
        if t == 1:
            x = d[at + 3]
            at += 4
            for i in range(l - 1, r):
                units[i] += x
        else:
            at += 3
            total = 0
            for i in range(l - 1, r):
                total += units[i] * rate[i]
            print(total)


main()
