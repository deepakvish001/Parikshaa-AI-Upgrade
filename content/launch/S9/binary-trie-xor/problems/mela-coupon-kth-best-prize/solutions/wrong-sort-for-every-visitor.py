import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    coupons = [int(v) for v in data[2:2 + n]]
    for i in range(q):
        x, k = int(data[2 + n + 2 * i]), int(data[3 + n + 2 * i])
        prizes = sorted((x ^ c for c in coupons), reverse=True)
        print(prizes[k - 1])


main()
