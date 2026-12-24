import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, cap = data[0], data[1]
    best = [0] * (cap + 1)
    for i in range(n):
        w, p, c, q = data[2 + 4 * i:6 + 4 * i]
        heavy = w + q
        for _ in range(min(c, cap // heavy)):
            for x in range(cap, heavy - 1, -1):
                if best[x - heavy] + p > best[x]:
                    best[x] = best[x - heavy] + p
    print(best[cap])


main()
