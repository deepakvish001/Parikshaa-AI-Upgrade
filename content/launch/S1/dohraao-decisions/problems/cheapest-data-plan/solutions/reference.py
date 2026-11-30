import sys


def main():
    data = sys.stdin.read().split()
    g = int(data[0])                                      # viz: read
    lite = 199 + 20 * (g - 10) if g > 10 else 199         # viz: lite
    plus = 299 + 15 * (g - 25) if g > 25 else 299         # viz: plus
    full = 499
    name, cost = "LITE", lite                             # viz: start
    if plus < cost:
        name, cost = "PLUS", plus
    if full < cost:
        name, cost = "MAX", full
    print(name, cost)                                     # viz: print


main()
