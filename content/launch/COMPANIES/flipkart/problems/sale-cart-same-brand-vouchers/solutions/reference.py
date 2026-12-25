import sys


def cart_total(n, k, c, brand, price):
    # Unit i has brand[i] and price[i]. Return the smallest amount to pay.
    groups = {}
    for i in range(n):
        groups.setdefault(brand[i], []).append(price[i])  # viz: put
    savings = []
    for prices in groups.values():
        prices.sort(reverse=True)
        savings.extend(prices[k - 1::k])
    savings.sort(reverse=True)
    return sum(price) - sum(savings[:c])


def main():
    data = sys.stdin.read().split()
    n, k, c = int(data[0]), int(data[1]), int(data[2])
    brand = [int(x) for x in data[3:3 + 2 * n:2]]
    price = [int(x) for x in data[4:4 + 2 * n:2]]
    print(cart_total(n, k, c, brand, price))


main()
