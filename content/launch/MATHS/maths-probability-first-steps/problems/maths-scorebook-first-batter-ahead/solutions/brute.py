import sys
from math import gcd


def main():
    data = sys.stdin.read().split()
    n, m, t = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    b = [int(x) for x in data[3 + n:]]
    seen = 0
    ahead = 0
    for x in a:
        for y in b:
            if x + y >= t:
                seen += 1
                if x > y:
                    ahead += 1
    if seen == 0:
        print(-1)
    else:
        g = gcd(ahead, seen)
        print(ahead // g, seen // g)


main()
