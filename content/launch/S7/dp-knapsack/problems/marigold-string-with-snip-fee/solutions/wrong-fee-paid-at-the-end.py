import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    L, m, c = data[0], data[1], data[2]
    price = data[3:]
    best = [(0, 0)] * (L + 1)
    for size in range(1, L + 1):
        options = [(price[k - 1] + best[size - k][0], best[size - k][1] - 1) for k in range(1, min(m, size) + 1)]
        best[size] = max(options)
    total, minus = best[L]
    print(total - c * (-minus - 1))


main()
