import sys
import math
import numpy as np


def is_over(causes, fix, shows):
    return True


def fixed_plan(fix, price, kit, kit_price, shows):
    return 0


def adaptive_plan(weight, fix, price, kit, kit_price, shows):
    return 0, 1


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        H, E, K = data[at:at + 3]
        at += 3
        weight, fix, kit_price = data[at:at + H], data[at + H:at + 2 * H], data[at + 2 * H:at + 2 * H + K]
        at += 2 * H + K
        price, kit, shows = [], [], []
        for _ in range(E):
            price.append(data[at])
            kit.append(data[at + 1])
            shows.append(data[at + 2:at + 2 + H])
            at += 2 + H
        top, bottom = adaptive_plan(weight, fix, price, kit, kit_price, shows)
        print(fixed_plan(fix, price, kit, kit_price, shows), top, bottom)


main()
