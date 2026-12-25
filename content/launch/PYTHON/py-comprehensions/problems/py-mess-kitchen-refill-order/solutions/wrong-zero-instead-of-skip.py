import sys


def refill_order(stock, target):
    return {item: target - left if left < target else 0 for item, left in stock.items()}


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    stock = {data[i]: int(data[i + 1]) for i in range(3, 3 + 2 * n, 2)}
    before = list(stock.items())
    for target in (int(data[1]), int(data[2])):
        order = refill_order(stock, target)
        if list(stock.items()) != before:
            print("stock changed")
            return
        if not isinstance(order, dict) or order is stock:
            print("not a new dictionary")
            return
        print(len(order))
        for item, amount in order.items():
            print(item, amount)


main()
