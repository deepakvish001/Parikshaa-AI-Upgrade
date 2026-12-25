import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    boats = sorted(zip(data[2::2][:n], data[1::2][:n]))
    mod = 998244353
    top = max(x for _, x in boats)
    mu = [0] * (top + 1)
    mu[1] = 1
    for d in range(1, top + 1):
        for m in range(2 * d, top + 1, d):
            mu[m] -= mu[d]
    total = 0
    for d in range(1, top + 1):
        if not mu[d]:
            continue
        masts = [height for height, teeth in boats if teeth % d == 0]
        m = len(masts)
        for i, height in enumerate(masts):
            total += mu[d] * height * (pow(2, i, mod) - pow(2, m - 1 - i, mod))
    print(total % mod)


main()
