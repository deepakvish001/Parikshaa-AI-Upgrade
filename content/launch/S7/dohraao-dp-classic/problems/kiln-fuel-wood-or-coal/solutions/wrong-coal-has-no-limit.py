import sys


def cheapest_fire(S, w, c):
    INF = 10**18
    wood, one, two = w[0], c[0], INF
    for i in range(1, len(w)):
        nwood = w[i] + min(wood, one + S, two + S)
        none = c[i] + min(wood + S, one)
        ntwo = two
        wood, one, two = nwood, none, ntwo  # viz: day
    return min(wood, one, two)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, S = data[0], data[1]
    print(cheapest_fire(S, data[2:n + 2], data[n + 2:]))


main()
