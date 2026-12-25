import sys


def trade_stars(m, have, rate):
    # have has m numbers, rate has m - 1. Return (trades, cards_left).
    trades = 0
    left = 0
    carry = 0
    for i in range(m - 1):
        c = have[i] + carry
        carry = c // rate[i]  # viz: level
        trades += carry
        left += c % rate[i]
    left += have[m - 1] + carry
    return trades, left


def main():
    data = list(map(int, sys.stdin.read().split()))
    m = data[0]
    print(*trade_stars(m, data[1: 1 + m], data[1 + m:]))


main()
