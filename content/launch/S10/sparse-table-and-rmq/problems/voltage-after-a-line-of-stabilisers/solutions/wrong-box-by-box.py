import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    boxes = [data[2 + 3 * i:5 + 3 * i] for i in range(n)]
    at = 2 + 3 * n
    for _ in range(q):
        l, r, x = data[at:at + 3]
        at += 3
        for i in range(l - 1, r):
            d, lo, hi = boxes[i]
            x += d
            if x < lo:
                x = lo
            elif x > hi:
                x = hi
        print(x)


main()
