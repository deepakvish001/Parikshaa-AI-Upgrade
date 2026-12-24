import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d, w = data[0], data[1], data[2]
    a = data[3:]
    best = sum(a)
    for mask in range(1 << (n - 1)):
        if bin(mask).count("1") + 1 > d:
            continue
        worst = 0
        day = 0
        for i in range(n):
            day += a[i]
            if i == n - 1 or mask >> i & 1:
                worst = max(worst, day)
                day = w
        best = min(best, worst)
    print(best)


main()
