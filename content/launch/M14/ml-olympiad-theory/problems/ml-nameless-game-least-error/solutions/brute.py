import sys
from math import log


def entropy(chances):
    return sum(-q * log(q, 2) for q in chances if q > 0)


def main():
    data = [int(q) for q in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        K, R = data[at], data[at + 1]
        at += 2
        rows = [data[at + y * R:at + (y + 1) * R] for y in range(K)]
        at += K * R
        total = sum(map(sum, rows))
        H = err = 0.0
        for x in range(R):
            column = [rows[y][x] for y in range(K)]
            games = sum(column)
            if games == 0:
                continue
            H += games / total * entropy([q / games for q in column])
            err += (games - max(column)) / total
        a, b = 0.0, 1 - 1 / K
        for _ in range(60):
            mid = (a + b) / 2
            if entropy([1 - mid] + [mid / (K - 1)] * (K - 1)) < H:
                a = mid
            else:
                b = mid
        high = 0.0
        for m in range(1, K + 1):
            for z in range(m + 1, K + 1):
                h1, h2 = log(m, 2), log(z, 2)
                part = (H - h1) / (h2 - h1)
                if -1e-9 <= part <= 1 + 1e-9:
                    high = max(high, (1 - part) * (1 - 1 / m) + part * (1 - 1 / z))
        print("%.7f %.7f %.7f %.7f" % (H, err, a, high))


main()
