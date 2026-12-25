import sys
from math import gcd


def main():
    w, h, k = map(int, sys.stdin.read().split())
    pegs = [(x, y) for x in range(w + 1) for y in range(h + 1)]
    total = 0
    for i in range(len(pegs)):
        x1, y1 = pegs[i]
        for j in range(i + 1, len(pegs)):
            x2, y2 = pegs[j]
            if gcd(x2 - x1, y2 - y1) == k + 1:
                total += 1
    print(total % 1000000007)


main()
