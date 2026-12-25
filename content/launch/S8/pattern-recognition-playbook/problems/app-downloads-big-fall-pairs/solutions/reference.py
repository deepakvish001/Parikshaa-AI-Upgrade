import sys


def big_falls(a, d):
    size = 1000001
    tree = [0] * (size + 1)
    total = 0
    for seen, value in enumerate(a):
        x = min(value + d + 1, size)
        small = 0
        while x > 0:
            small += tree[x]
            x &= x - 1
        total += seen - small  # viz: day
        x = value + 1
        while x <= size:
            tree[x] += 1
            x += x & -x
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(big_falls(data[2:], data[1]))


main()
