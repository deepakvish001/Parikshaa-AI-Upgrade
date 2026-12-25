import sys
from math import gcd


def play_chance(bat, ball):
    # Return (p, q): the probability that a random pair can start a game.
    no_bat = no_ball = neither = 0
    for x, y in zip(bat, ball):
        no_bat += x == "0"
        no_ball += y == "0"
        neither += x == "0" and y == "0"  # viz: student

    def pairs(k):
        return k * (k - 1) // 2

    total = pairs(len(bat))
    good = total - pairs(no_bat) - pairs(no_ball) + pairs(neither)
    g = gcd(good, total)
    return good // g, total // g


def main():
    data = sys.stdin.read().split()
    print(*play_chance(data[1], data[2]))


main()
