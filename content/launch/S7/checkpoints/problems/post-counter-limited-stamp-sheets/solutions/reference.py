import sys


def count_postage(s, value, stock):
    mod = 1000000007
    ways = [1] + [0] * s
    for v, c in zip(value, stock):
        run = ways[:]
        for total in range(v, s + 1):
            run[total] += run[total - v]
        width = (c + 1) * v
        for total in range(s, -1, -1):
            out = run[total - width] if total >= width else 0
            ways[total] = (run[total] - out) % mod
        ways[0] = 1  # viz: kind
    return ways[s]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s = data[0], data[1]
    print(count_postage(s, data[2::2][:n], data[3::2][:n]))


main()
