import sys


def fewest_coins(coins, amount):
    reach = 0
    used = 0
    bought = 0
    for price in range(1, amount + 1):
        if price <= reach:
            continue
        while used < len(coins) and coins[used] <= price:
            reach += coins[used]
            used += 1
        if reach < price:
            reach += price
            bought += 1
    return bought


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(fewest_coins(data[2:], data[1]))


main()
