import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, q = d[0], d[1], d[2]
    orders = [d[k:k + 3] for k in range(3, 3 + 3 * m, 3)]
    at = 3 + 3 * m
    for _ in range(q):
        i, a, b = d[at:at + 3]
        at += 3
        total = 0
        for t in range(a - 1, b):
            left, right, x = orders[t]
            if left <= i <= right:
                total += x
        print(total)


main()
