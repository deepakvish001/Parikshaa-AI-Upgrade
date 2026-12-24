import sys


def main():
    data = sys.stdin.read().split()
    f = [int(x) for x in data[1:]]
    sys.setrecursionlimit(10000)

    def go(a, b):
        if a > b:
            return 0
        m = min(range(a, b + 1), key=lambda k: f[k])
        return f[m] + max(go(a, m - 1), go(m + 1, b))

    print(go(0, len(f) - 1))


main()
