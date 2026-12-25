import sys


def main():
    x, y = [abs(int(v)) for v in sys.stdin.read().split()]
    sys.setrecursionlimit(10000)

    def need(a, b):
        if a + b == 0:
            return 0
        if a + b == 2:
            return 2
        return 1 + min(need(abs(a - 2), abs(b - 1)), need(abs(a - 1), abs(b - 2)))

    print(need(x, y))


main()
