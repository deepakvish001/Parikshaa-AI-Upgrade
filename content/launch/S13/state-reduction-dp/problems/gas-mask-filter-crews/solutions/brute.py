import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k, setup = data[:3]
    price = data[3:k + 4]
    gas = data[k + 4:]
    cost = [0]
    for end in range(n):
        kinds = set()
        options = []
        for begin in range(end, -1, -1):
            kinds |= {g for g in range(k) if gas[begin] >> g & 1}
            options.append(cost[begin] + setup + price[len(kinds)] * (end - begin + 1))
        cost.append(min(options))
    print(cost[n])


main()
