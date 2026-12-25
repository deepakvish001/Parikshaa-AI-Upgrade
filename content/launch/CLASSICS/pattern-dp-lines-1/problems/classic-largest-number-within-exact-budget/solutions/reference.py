import sys


def largest_number(price, budget):
    # price[0] is the price of digit 1. Return the number as a string.
    most = [0] + [-1] * budget
    for money in range(1, budget + 1):
        longest = -1
        for cost in price:
            if cost <= money and most[money - cost] >= 0:
                longest = max(longest, most[money - cost] + 1)
        most[money] = longest  # viz: fill
    if most[budget] <= 0:
        return "0"
    digits = []
    money = budget
    while money > 0:
        for d in range(9, 0, -1):
            cost = price[d - 1]
            if cost <= money and most[money - cost] == most[money] - 1:
                digits.append(str(d))
                money -= cost
                break
    return "".join(digits)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(largest_number(data[1:], data[0]))


main()
