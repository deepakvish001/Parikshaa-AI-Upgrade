import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, least = d[0], d[1]
    b = d[2:2 + n]
    found = 0
    for first in range(n):
        total = 0
        for last in range(first, n):
            total += b[last]
            if last - first + 1 >= least and total > 0:
                found += 1
    print(found)


main()
