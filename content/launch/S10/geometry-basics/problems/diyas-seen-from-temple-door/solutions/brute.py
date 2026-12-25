import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    lamps = [tuple(data[1 + 3 * i:4 + 3 * i]) for i in range(n)]
    seen = 0
    for x, y, h in lamps:
        d = x * x + y * y
        hidden = False
        for a, b, g in lamps:
            if g >= h and x * b == y * a and x * a + y * b > 0 and a * a + b * b < d:
                hidden = True
                break
        if not hidden:
            seen += 1
    print(seen)


main()
