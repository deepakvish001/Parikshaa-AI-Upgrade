import sys


def build(a):
    if not a:
        return []
    mid = len(a) // 2
    return [a[mid]] + build(a[:mid]) + build(a[mid + 1:])


def main():
    d = sys.stdin.read().split()
    a = [int(x) for x in d[1:]]
    m = len(a) // 2
    print(*([a[m]] + a[:m] + a[m + 1:]))


main()
