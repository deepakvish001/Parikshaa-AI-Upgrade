import sys
from itertools import permutations


def rack(order):
    left, right = {}, {}
    for key in order[1:]:
        at = order[0]
        while True:
            side = left if key < at else right
            if at not in side:
                side[at] = key
                break
            at = side[at]
    return order[0], left, right


def main():
    data = sys.stdin.read().split()
    order = [int(x) for x in data[1:]]
    target = rack(order)
    same = 0
    for other in permutations(order):
        if rack(other) == target:
            same += 1
    print((same - 1) % 1000000007)


main()
