import sys


def main():
    data = sys.stdin.read().split()
    coins = int(data[0])    # the child's coins are already read
    price = int(data[1])    # the coins for one game are already read
    games = coins // price + 1  # viz: s1
    rest = coins - games * price  # viz: s2
    print(f"Games: {games}")  # viz: s3
    print(f"Coins left: {rest}")  # viz: s4


main()
