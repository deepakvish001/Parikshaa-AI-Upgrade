import sys


def main():
    data = sys.stdin.read().split()
    n, b, k = int(data[0]), int(data[1]), int(data[2])
    c = [int(x) for x in data[3:]]
    good = 0
    for l in range(n):
        have = [0] * b
        for r in range(l, n):
            for j in range(b):
                have[j] += (c[r] >> j) & 1
            if min(have) >= 1 and max(have) <= k:
                good += 1
    print(good)


main()
