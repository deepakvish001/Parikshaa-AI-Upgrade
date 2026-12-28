import sys
import numpy as np

# You may add helpers: rows of zeros and ones, exact elimination, ...


def blind(runs, k):
    return 0, [0] * (1 + k + k * (k - 1) // 2)


def fewest_extra(runs, k, a, b):
    return 0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, m, a, b = [int(x) for x in data[at:at + 4]]
        runs = data[at + 4:at + 4 + m]
        at += 4 + m
        count, labels = blind(runs, k)
        print(count)
        print(*labels)
        print(fewest_extra(runs, k, a, b))


main()
