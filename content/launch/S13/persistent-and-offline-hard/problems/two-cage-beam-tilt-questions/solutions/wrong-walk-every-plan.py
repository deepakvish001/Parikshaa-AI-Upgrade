import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, k = data[:3]
    w = data[3:3 + n]
    at = 3 + n
    for _ in range(q):
        l, r, x = data[at:at + 3]
        at += 3
        tilts = {x}
        for weight in w[l - 1:r]:
            tilts = {t + d for t in tilts for d in (weight, -weight) if -k <= t + d <= k}
            if not tilts:
                break
        print(min((abs(t) for t in tilts), default=-1))


main()
