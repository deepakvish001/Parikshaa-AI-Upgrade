import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, k = data[:3]
    a = data[3:3 + n]
    up = [0] * n
    for i in range(1, n):
        d = (a[i] - a[i - 1]) % k
        up[i] = up[i - 1] + min(d, k - d)
    at = 3 + n
    for _ in range(q):
        l, r = data[at] - 1, data[at + 1] - 1
        at += 2
        print((min(a[l], k - a[l]) + up[r] - up[l] + min(a[r], k - a[r]) + 1) // 2)


main()
