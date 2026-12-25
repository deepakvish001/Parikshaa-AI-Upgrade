import sys


def bulb_units(cost, a, t):
    # Battery units used when the board goes up t times from a.
    total = 0
    for i in range(len(cost)):
        flips = abs((((a + t) % (1 << len(cost))) >> i) - (a >> i))
        total += flips * cost[i]  # viz: bulb
    return total


def main():
    data = sys.stdin.read().split()
    bulbs, q = int(data[0]), int(data[1])
    cost = [int(x) for x in data[2:2 + bulbs]]
    at = 2 + bulbs
    for _ in range(q):
        print(bulb_units(cost, int(data[at]), int(data[at + 1])))
        at += 2


main()
