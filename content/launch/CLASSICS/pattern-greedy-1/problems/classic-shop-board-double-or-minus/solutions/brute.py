import sys


def main():
    x, y = map(int, sys.stdin.read().split())
    best = None
    for doubles in range(0, 62):
        extra = x * 2 ** doubles - y
        if extra < 0:
            continue
        presses = doubles
        for level in range(doubles, -1, -1):
            presses += extra // 2 ** level
            extra %= 2 ** level
        if best is None or presses < best:
            best = presses
    print(best)


main()
