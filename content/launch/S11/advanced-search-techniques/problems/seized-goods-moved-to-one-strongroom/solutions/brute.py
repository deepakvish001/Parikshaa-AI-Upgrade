import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, budget = d[0], d[1]
    x = d[2:2 + n]
    w = d[2 + n:2 + 2 * n]
    f = d[2 + 2 * n:]
    best = (0, 0)
    rooms = [k for k in range(n) if f[k]]
    for l in range(n):
        for r in range(l, n):
            cost = min(sum(w[i] * abs(x[i] - x[k]) for i in range(l, r + 1)) for k in rooms)
            if cost <= budget and r - l + 1 > best[0]:
                best = (r - l + 1, l + 1)
    print(best[0], best[1])


main()
