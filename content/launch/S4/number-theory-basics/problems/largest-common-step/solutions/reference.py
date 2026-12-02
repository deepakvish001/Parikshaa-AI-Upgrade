import sys
from math import gcd


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # d works exactly when d divides every a[i] - a[0]. So the answer is the gcd of those differences.
    g = 0  # gcd(0, x) = x, so 0 is the right start
    for i in range(1, n):
        diff = abs(a[i] - a[0])  # viz: diff
        g = gcd(g, diff)  # viz: gcd
    # g = 0 means every difference is 0: all values are equal and every d works.
    sys.stdout.write(f"{g if g > 0 else -1}\n")


main()
