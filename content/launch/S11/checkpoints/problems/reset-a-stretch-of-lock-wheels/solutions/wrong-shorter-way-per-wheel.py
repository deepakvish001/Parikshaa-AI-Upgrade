import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, k = data[:3]
    h = [x if 2 * x <= k else x - k for x in data[3:3 + n]]
    up = [0] * n
    for i in range(1, n):
        up[i] = up[i - 1] + abs(h[i] - h[i - 1])
    at = 3 + n
    for _ in range(q):
        l, r = data[at] - 1, data[at + 1] - 1
        at += 2
        print((abs(h[l]) + up[r] - up[l] + abs(h[r])) // 2)


main()
