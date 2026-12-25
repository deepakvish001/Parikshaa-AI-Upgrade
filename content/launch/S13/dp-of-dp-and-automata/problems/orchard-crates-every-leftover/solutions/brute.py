import sys
from itertools import product


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m, k, n = data[:3]
    sizes = data[3:3 + k]
    good = 0
    for row in product(sizes, repeat=n):
        left = {0}
        for w in row:
            left = left | {(x + w) % m for x in left}
        if len(left) == m:
            good += 1
    print(good % 1000000007)


main()
