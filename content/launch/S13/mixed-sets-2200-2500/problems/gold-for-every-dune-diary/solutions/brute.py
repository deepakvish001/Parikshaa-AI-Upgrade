import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, d = data[0], data[1]
    gold = [0] + data[2:]
    ways = {(0, 0, 0): 1}
    for _ in range(n):
        after = {}
        for (at, west, east), many in ways.items():
            for to in (at - 1, at + 1):
                key = (to, min(west, to), max(east, to))
                after[key] = after.get(key, 0) + many
        ways = after
    total = 0
    for (at, west, east), many in ways.items():
        if at == d:
            total += many * gold[east - west + 1]
    print(total % 1000000007)


main()
