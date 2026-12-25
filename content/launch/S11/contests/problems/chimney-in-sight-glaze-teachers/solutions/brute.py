import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    h = data[1:n + 1]
    s = data[n + 1:2 * n + 1]
    t = data[2 * n + 1:3 * n + 1]
    cost = [0] * n
    for i in range(1, n):
        best, tall = None, 0
        for j in range(i - 1, -1, -1):
            if tall < h[j]:
                value = cost[j] + s[j] * t[i]
                if best is None or value < best:
                    best = value
            tall = max(tall, h[j])
        cost[i] = best
    print(*cost)


main()
