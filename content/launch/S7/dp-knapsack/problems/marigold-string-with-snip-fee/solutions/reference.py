import sys


def best_profit(L, m, c, price):
    # price[k - 1] is the price of a piece of k feet
    best = [0] * (L + 1)
    for size in range(1, L + 1):
        top = price[size - 1] if size <= m else -10**18
        for k in range(1, min(m, size - 1) + 1):
            value = price[k - 1] - c + best[size - k]
            if value > top:
                top = value
        best[size] = top  # viz: size
    return best[L]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_profit(data[0], data[1], data[2], data[3:]))


main()
