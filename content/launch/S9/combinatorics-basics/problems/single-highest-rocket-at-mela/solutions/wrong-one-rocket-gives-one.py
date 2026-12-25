import sys


def count_single_top(a):
    mod = 1000000007
    top = max(a)
    ends = [0] * (top + 1)
    for x in a:
        ends[x] += 1
    tall = len(a)
    low = 1
    total = 0
    for v in range(1, top + 1):
        total = (total + tall * (pow(v - 1, tall - 1, mod) if v > 1 else 0) * low) % mod  # viz: height
        tall -= ends[v]
        low = low * pow(v, ends[v], mod) % mod
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_single_top(data[1:]))


main()
