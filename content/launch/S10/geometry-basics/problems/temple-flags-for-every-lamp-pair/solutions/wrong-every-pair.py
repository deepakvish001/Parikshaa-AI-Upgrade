import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    p = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    total = 0
    for j in range(n):
        for i in range(j):
            total += abs(p[i][0] * p[j][1] - p[i][1] * p[j][0])
    print(total)


main()
