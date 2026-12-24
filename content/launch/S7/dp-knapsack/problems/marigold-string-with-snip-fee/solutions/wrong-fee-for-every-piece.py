import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    L, m, c = data[0], data[1], data[2]
    price = data[3:]
    best = [0] * (L + 1)
    for size in range(1, L + 1):
        best[size] = max(price[k - 1] - c + best[size - k] for k in range(1, min(m, size) + 1))
    print(best[L])


main()
