import sys
from itertools import product


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    M = 998244353
    at = 1
    wheels = []
    for _ in range(data[0]):
        m = data[at]
        wheels.append(data[at + 1:at + 1 + m])
        at += 1 + m
    total = ways = 0
    for shown in product(*wheels):
        total += max(shown)
        ways += 1
    print(total % M * pow(ways, M - 2, M) % M)


main()
