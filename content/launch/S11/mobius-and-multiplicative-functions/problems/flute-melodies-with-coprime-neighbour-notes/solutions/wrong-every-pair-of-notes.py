import sys
from math import gcd


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, L, b = data[0], data[1], data[2]
    banned = set(data[3:3 + b])
    notes = [x for x in range(1, m + 1) if x not in banned]
    ways = {x: 1 for x in notes}
    for _ in range(L - 1):
        ways = {x: sum(ways[y] for y in notes if gcd(x, y) == 1) % 1000000007 for x in notes}
    print(sum(ways.values()) % 1000000007)


main()
