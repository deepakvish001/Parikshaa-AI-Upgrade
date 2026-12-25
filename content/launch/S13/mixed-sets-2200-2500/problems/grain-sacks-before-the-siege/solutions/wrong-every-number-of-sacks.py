import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    forts = [data[1 + 3 * i:4 + 3 * i] for i in range(n)]
    toll = data[1 + 3 * n:] + [0]
    cost = {0: 0}
    for (have, low, high), price in zip(forts, toll):
        after = {}
        for carried, coins in cost.items():
            for keep in range(low, high + 1):
                out = carried + have - keep
                total = coins + abs(out) * price
                if total < after.get(out, total + 1):
                    after[out] = total
        cost = after
    print(cost.get(0, -1))


main()
