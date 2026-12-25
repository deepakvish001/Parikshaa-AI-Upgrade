import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a = data[0], data[1:]
    M = 998244353
    h = [0] * (n + 2)
    for i in range(1, n + 1):
        h[i] = (h[i - 1] + pow(i, M - 2, M)) % M
    answer = 0
    for d in range(n):
        weight = 0
        for j in range(n - d):
            k = j + d + 1
            times = 1 + h[k] - h[d + 1] + h[n - j] - h[d + 1]
            weight += a[j] * a[j + d] * times
        answer += weight * (1 if d == 0 else 2)
    print(answer % M)


main()
