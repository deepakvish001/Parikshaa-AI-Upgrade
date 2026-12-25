import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, p = data[0], data[1], data[2:]
    best = n
    for k in range(1, m + 1):
        best = min(best, p.count(k))
    print(best)


main()
