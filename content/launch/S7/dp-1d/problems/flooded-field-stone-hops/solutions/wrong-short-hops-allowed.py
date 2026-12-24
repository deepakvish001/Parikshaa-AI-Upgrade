import sys


def count_crossings(field, lo, hi):
    n = len(field)
    lo = 1
    mod = 1000000007
    sums = [0, 1] + [0] * (n - 1)
    ways = 1
    for i in range(1, n):
        ways = 0
        if field[i] == "." and i >= lo:
            ways = (sums[i - lo + 1] - sums[max(0, i - hi)]) % mod
        sums[i + 1] = sums[i] + ways  # viz: stone
    return ways


def main():
    data = sys.stdin.read().split()
    print(count_crossings(data[2], int(data[0]), int(data[1])))


main()
