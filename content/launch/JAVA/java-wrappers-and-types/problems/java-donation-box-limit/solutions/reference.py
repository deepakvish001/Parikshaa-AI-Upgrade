import sys


def fits(x):
    return -2**31 <= x < 2**31


def main():
    data = list(map(int, sys.stdin.read().split()))
    box, n = data[0], data[1]
    for i in range(n):
        c, v = data[2 + 2 * i], data[3 + 2 * i]
        if fits(c * v) and fits(box + c * v):
            box += c * v
            print("OK", box)
        else:
            print("NO", box)


main()
