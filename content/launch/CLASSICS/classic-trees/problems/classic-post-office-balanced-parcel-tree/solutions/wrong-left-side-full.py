import sys


def build(a):
    if not a:
        return []
    mid = (1 << (len(a).bit_length() - 1)) - 1
    return [a[mid]] + build(a[:mid]) + build(a[mid + 1:])


def main():
    d = sys.stdin.read().split()
    print(*build([int(x) for x in d[1:]]))


main()
