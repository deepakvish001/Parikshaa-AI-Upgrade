import sys


def area2(p):
    total = 0
    for i in range(len(p)):
        total += p[i - 1][0] * p[i][1] - p[i - 1][1] * p[i][0]
    return abs(total)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    p = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    good = 0
    for i in range(n):
        for j in range(i + 2, n):
            if i == 0 and j == n - 1:
                continue
            if area2(p[i:j + 1]) >= m and area2(p[j:] + p[:i + 1]) >= m:
                good += 1
    print(good)


main()
