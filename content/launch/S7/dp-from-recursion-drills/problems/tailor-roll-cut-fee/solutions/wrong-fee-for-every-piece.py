import sys


def best_cloth(n, k, f, price):
    # price[size - 1] is the price of a piece of size metres.
    best = [0] * (n + 1)
    for x in range(1, n + 1):
        top = price[x - 1] - f if x <= k else -10**9
        for size in range(1, min(k, x - 1) + 1):
            top = max(top, price[size - 1] - f + best[x - size])
        best[x] = top  # viz: length
    return best[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, f = data[0], data[1], data[2]
    print(best_cloth(n, k, f, data[3:]))


main()
