import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    h = data[1:n + 1]
    w = data[n + 1:2 * n + 1]
    p = data[2 * n + 1:3 * n]
    d = data[3 * n:4 * n - 1]
    a = h[:]
    for i in range(n - 1, 0, -1):
        q = p[i - 1] - 1
        if h[q] - h[i] < d[i - 1]:
            if w[q] < w[i]:
                h[q] = h[i] + d[i - 1]
            else:
                h[i] = h[q] - d[i - 1]
    for i in range(1, n):
        h[i] = min(h[i], h[p[i - 1] - 1] - d[i - 1])
    print(sum(w[i] * abs(h[i] - a[i]) for i in range(n)))


main()
