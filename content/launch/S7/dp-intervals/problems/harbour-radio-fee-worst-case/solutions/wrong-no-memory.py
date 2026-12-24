import sys


def go(f, a, b):
    if a > b:
        return 0
    return min(f[k] + max(go(f, a, k - 1), go(f, k + 1, b)) for k in range(a, b + 1))


def main():
    data = sys.stdin.read().split()
    f = [int(x) for x in data[1:]]
    print(go(f, 0, len(f) - 1))


main()
