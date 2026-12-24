import sys


def main():
    data = sys.stdin.read().split()
    f = [int(x) for x in data[1:]]

    def go(a, b):
        if a > b:
            return 0
        m = (a + b) // 2
        return f[m] + max(go(a, m - 1), go(m + 1, b))

    print(go(0, len(f) - 1))


main()
