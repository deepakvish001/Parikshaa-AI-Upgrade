import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for t in range(data[0]):
        a, b, d = data[1 + 3 * t:4 + 3 * t]
        squads = 0
        caps = 0
        for x in range(a + 1):
            y = x - d
            if 0 <= y <= b:
                ways = math.comb(a, x) * math.comb(b, y)
                squads += ways
                caps += x * ways
        print(squads % 1000000007, caps % 1000000007)


import math
main()
