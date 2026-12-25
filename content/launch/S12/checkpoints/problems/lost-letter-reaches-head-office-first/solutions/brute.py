import sys


M = 998244353


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    p = [0] + [next(data) for _ in range(n)]
    for _ in range(q):
        if next(data) == 1:
            i = next(data)
            p[i] = next(data)
            continue
        l, s, r = next(data), next(data), next(data)
        h = {l: 0, l + 1: 1}
        for i in range(l + 1, r):
            right = p[i] * pow(100, -1, M) % M
            h[i + 1] = (h[i] - (1 - right) * h[i - 1]) * pow(right, -1, M) % M
        print(h[s] * pow(h[r], -1, M) % M)


main()
