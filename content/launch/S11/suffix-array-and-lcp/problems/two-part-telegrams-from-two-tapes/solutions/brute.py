import sys


def main():
    a, b = sys.stdin.read().split()
    first = {a[i:j] for i in range(len(a)) for j in range(i + 1, len(a) + 1)}
    second = {b[i:j] for i in range(len(b)) for j in range(i + 1, len(b) + 1)}
    print(len({x + y for x in first for y in second}))


main()
