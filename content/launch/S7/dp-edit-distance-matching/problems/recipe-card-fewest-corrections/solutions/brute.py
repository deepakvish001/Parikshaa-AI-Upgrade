import sys


def go(a, b):
    if not a or not b:
        return len(a) + len(b)
    if a[0] == b[0]:
        return go(a[1:], b[1:])
    return 1 + min(go(a[1:], b[1:]), go(a[1:], b), go(a, b[1:]))


def main():
    a, b = sys.stdin.read().split()
    print(go(a, b))


main()
