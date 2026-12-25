import sys
import itertools


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    for q in range(t):
        b, c, k = (int(v) for v in data[1 + 3 * q:4 + 3 * q])
        length = 1
        while (c + 1) ** length <= k:
            length += 1
        totals = []
        for pick in itertools.product(range(c + 1), repeat=length):
            value = sum(d * b ** i for i, d in enumerate(pick))
            if value > 0:
                totals.append(value)
        totals.sort()
        print(sum(totals[:k]) % 1000000007)


main()
