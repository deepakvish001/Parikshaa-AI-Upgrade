import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, k = data[:3]
    a = data[3:3 + n]
    at = 3 + n
    for _ in range(q):
        l, r = data[at], data[at + 1]
        at += 2
        best = {0: 0}
        for x in a[l - 1:r]:
            new = {}
            for h in (x - 2 * k, x - k, x, x + k):
                new[h] = min(cost + abs(h - old) for old, cost in best.items())
            best = new
        print(min(cost + abs(h) for h, cost in best.items()) // 2)


main()
