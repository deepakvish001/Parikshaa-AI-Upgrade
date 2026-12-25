import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    h = data[2:2 + n]
    f = data[2 + n:]
    best = [0] * n
    for j in range(1, n):
        options = []
        for i in range(j - 1, -1, -1):
            if j - i > k:
                break
            options.append(best[i] + abs(h[j] - h[i]))
        best[j] = max(options) - f[j]
    print(best[n - 1])


main()
