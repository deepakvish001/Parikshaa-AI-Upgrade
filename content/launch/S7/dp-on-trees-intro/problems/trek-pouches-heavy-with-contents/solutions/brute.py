import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit = data[0], data[1]
    weight = [0] + data[2:2 + n]
    up = [0, 0] + data[2 + n:]
    total = [0] * (n + 1)
    for bag in range(1, n + 1):
        at = bag
        while at:
            total[at] += weight[bag]
            at = up[at]
    print(sum(1 for t in total[1:] if t > limit))


main()
