import math
import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                         # viz: read
    ways = 0
    a = 0
    while a * a <= n:
        b = a
        while a * a + b * b <= n:
            rest = n - a * a - b * b
            c = int(math.sqrt(rest))
            while c * c > rest:
                c -= 1
            while (c + 1) * (c + 1) <= rest:
                c += 1
            if c * c == rest and c >= b:
                ways += 1                    # viz: found
            b += 1
        a += 1
    print(ways)                              # viz: print


main()
