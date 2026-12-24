import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, f = data[0], data[1]
    money = [0]
    for p in data[2:2 + n]:
        after = money + [None]
        for held, value in enumerate(money):
            if after[held + 1] is None or value - p > after[held + 1]:
                after[held + 1] = value - p
            if held and value + p - f > after[held - 1]:
                after[held - 1] = value + p - f
        money = after
    print(max(money))


main()
