import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    pole = [0] * (n + 1)
    at = 2
    for _ in range(q):
        if d[at] == 1:
            l, r, a, step = d[at + 1:at + 5]
            at += 5
            for i in range(l, r + 1):
                pole[i] += a + step * (i - l)
        else:
            print(pole[d[at + 1]])
            at += 2


main()
