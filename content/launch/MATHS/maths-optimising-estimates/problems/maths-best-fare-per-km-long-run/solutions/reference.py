import sys
from math import gcd


def best_rate(L, fare, km):
    n = len(fare)
    top, bottom = 0, 1
    for i in range(n - L + 1):
        money = road = 0
        length = 0
        for j in range(i, min(n, i + 2 * L - 1)):
            money += fare[j]
            road += km[j]
            length += 1
            if length >= L:
                if money * bottom > top * road:  # viz: stretch
                    top, bottom = money, road
    g = gcd(top, bottom)
    return top // g, bottom // g


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L = data[0], data[1]
    print(*best_rate(L, data[2:2 + n], data[2 + n:]))


main()
