import sys


def main():
    # Writes down every one of the n * n prices, sorts them, and takes the k-th.
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    prices = []
    for i in range(n):
        si, di = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        for j in range(n):
            prices.append(si + j * di)
    prices.sort()
    print(prices[k - 1])


main()
