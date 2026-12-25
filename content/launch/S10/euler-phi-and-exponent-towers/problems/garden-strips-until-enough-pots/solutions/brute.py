import sys
from math import gcd


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    for word in data[2:]:
        s = int(word)
        total = 0
        x = 0
        while total < s:
            x += 1
            total += gcd(n, x)
        print(x)


main()
