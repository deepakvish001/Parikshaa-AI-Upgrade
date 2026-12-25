import sys


def build(a):
    if not a:
        return []
    half = (a[0] + a[-1]) / 2
    mid = min(range(len(a)), key=lambda i: (abs(a[i] - half), -i))
    return [a[mid]] + build(a[:mid]) + build(a[mid + 1:])


def main():
    d = sys.stdin.read().split()
    print(*build([int(x) for x in d[1:]]))


main()
