import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    price = data[2:2 + n]
    for i in range(q):
        low, high = data[2 + n + 2 * i], data[3 + n + 2 * i]
        total = 0
        for p in price:
            if low <= p <= high:
                total += 1
        print(total)


main()
