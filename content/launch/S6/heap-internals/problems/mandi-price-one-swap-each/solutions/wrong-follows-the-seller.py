import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, price = data[0], data[1:]
    swaps = 0
    for start in range(n // 2 - 1, -1, -1):
        i = start
        while 2 * i + 1 < n:
            c = 2 * i + 1
            if c + 1 < n and price[c + 1] < price[c]:
                c += 1
            if price[c] >= price[i]:
                break
            price[i], price[c] = price[c], price[i]
            swaps += 1
            i = c
    print(swaps)
    print(*price)


main()
