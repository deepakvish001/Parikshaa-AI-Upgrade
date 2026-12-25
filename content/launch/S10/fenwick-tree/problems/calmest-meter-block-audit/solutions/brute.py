import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    r = d[2:2 + n]
    best = None
    for s in range(n - k + 1):
        total = 0
        for i in range(s, s + k):
            for j in range(i + 1, s + k):
                if r[i] > r[j]:
                    total += 1
        if best is None or total < best[0]:
            best = (total, s + 1)
    print(best[1], best[0])


main()
