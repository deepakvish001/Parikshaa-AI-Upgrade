import sys


def fewest_coins(coins, amount):
    reach = 0
    used = 0
    bought = 0
    while reach < amount:
        if used < len(coins) and coins[used] <= reach + 1:  # viz: grow
            reach += coins[used]
            used += 1
        else:
            reach += reach + 1
            bought += 1
    return bought


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(fewest_coins(data[2:], data[1]))


main()
