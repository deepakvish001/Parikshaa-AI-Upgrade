import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    a = data[1:]
    n = len(a)
    best = 0
    for i in range(n):
        for j in range(i + 1, n):
            x, y, size = a[i], a[j], 2
            while x + y in a:
                x, y = y, x + y
                size += 1
            if size >= 3 and size > best:
                best = size
    print(best)


main()
