import sys


def fewest_coins(coins, amount):
    reach = sum(coins)
    bought = 0 if coins[0] == 1 else 1
    reach += bought
    while reach < amount:
        reach += reach + 1
        bought += 1
    return bought


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(fewest_coins(data[2:], data[1]))


main()
