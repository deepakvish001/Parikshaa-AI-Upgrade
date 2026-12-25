import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    a = data[1:n + 1]
    w = data[n + 1:2 * n + 1]
    p = data[2 * n + 1:3 * n]
    d = data[3 * n:4 * n - 1]
    h = a[:]
    total = 0
    for i in range(1, n):
        h[i] = min(a[i], h[p[i - 1] - 1] - d[i - 1])
        total += w[i] * (a[i] - h[i])
    print(total)


main()
