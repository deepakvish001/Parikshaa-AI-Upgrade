import sys
import math


def fits(a, b, d, m):
    for x in (m, -m):
        rest = d - a * x
        if rest % b == 0 and abs(rest // b) <= m:
            return True
    for y in (m, -m):
        rest = d - b * y
        if rest % a == 0 and abs(rest // a) <= m:
            return True
    return False


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        a, b, d = int(data[3 * i + 1]), int(data[3 * i + 2]), int(data[3 * i + 3])
        if d % math.gcd(a, b):
            print(-1)
            continue
        m = 0
        while not fits(a, b, d, m):
            m += 1
        print(m)


main()
