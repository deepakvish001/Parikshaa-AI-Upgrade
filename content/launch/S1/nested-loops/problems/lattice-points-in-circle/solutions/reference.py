import math
import sys


def main():
    data = sys.stdin.read().split()
    r = int(data[0])                         # viz: read
    count = 0
    # Python is slow for 2 loops of 4001 rounds each (about 1.6 * 10^7 checks),
    # so for each x we work out the whole column at once: y goes from -y_max to y_max,
    # where y_max is the whole square root of r * r - x * x.
    for x in range(-r, r + 1):
        rest = r * r - x * x
        y_max = int(math.sqrt(rest))
        while y_max * y_max > rest:
            y_max -= 1
        while (y_max + 1) * (y_max + 1) <= rest:
            y_max += 1
        row = 2 * y_max + 1
        count += row                         # viz: row
    print(count)                             # viz: print


main()
