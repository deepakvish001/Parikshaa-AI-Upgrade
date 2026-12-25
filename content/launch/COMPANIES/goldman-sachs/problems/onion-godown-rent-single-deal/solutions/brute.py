import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, c = data[:3]
    price = data[3:]
    best = None
    for s in range(n):
        for b in range(s - k + 1):
            profit = price[s] - price[b] - c * (s - b)
            if profit > 0:
                key = (-profit, s - b, s)
                if best is None or key < best[0]:
                    best = (key, (profit, b + 1, s + 1))
    print(*(best[1] if best else (0, 0, 0)))


main()
