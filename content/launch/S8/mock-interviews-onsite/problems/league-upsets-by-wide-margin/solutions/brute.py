import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, D = data[:2]
    r = data[2:]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            if r[j] - r[i] > D:
                total += 1
    print(total)


main()
