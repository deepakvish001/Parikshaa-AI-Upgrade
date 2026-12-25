import sys


M = 998244353


def main():
    data = list(map(int, sys.stdin.read().split()))
    days, n = data[0], data[1]
    hundredth = pow(100, M - 2, M)
    total = 0
    for sick in range(1 << n):
        chance = 1
        covered = [False] * (days + 1)
        for i in range(n):
            l, r, p = data[2 + 3 * i:5 + 3 * i]
            if sick >> i & 1:
                chance = chance * p * hundredth % M
            else:
                chance = chance * (100 - p) * hundredth % M
                for d in range(l, r + 1):
                    covered[d] = True
        gaps = 0
        for d in range(1, days + 1):
            if not covered[d] and (d == 1 or covered[d - 1]):
                gaps += 1
        total = (total + chance * gaps) % M
    print(total)


main()
