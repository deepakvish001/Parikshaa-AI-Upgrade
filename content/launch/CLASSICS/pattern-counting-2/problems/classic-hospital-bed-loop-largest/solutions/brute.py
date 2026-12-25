import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:]]
    best = 0
    for start in range(n):
        at = a[start]
        size = 1
        while at != start:
            at = a[at]
            size += 1
        best = max(best, size)
    print(best)


main()
