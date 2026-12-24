import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, gap, a = d[0], d[1], d[2:]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            if a[i] - a[j] > gap:
                total += 1
    print(total)


main()
