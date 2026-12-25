import sys


def main():
    x, y = [abs(int(v)) for v in sys.stdin.read().split()]
    x, y = max(x, y), min(x, y)
    d = x - y
    if y > d:
        print(d - 2 * ((d - y) // 3))
    else:
        print(d - 2 * ((d - y) // 4))


main()
