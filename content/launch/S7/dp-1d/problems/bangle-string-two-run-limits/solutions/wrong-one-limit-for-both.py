import sys


def count_sets(n, a, b):
    mod = 1000000007
    red_sum = [0, 1] + [0] * n
    green_sum = [0, 1] + [0] * n
    red = green = 1
    for i in range(1, n + 1):
        red = (green_sum[i] - green_sum[max(0, i - a)]) % mod
        green = (red_sum[i] - red_sum[max(0, i - a)]) % mod
        red_sum[i + 1] = red_sum[i] + red
        green_sum[i + 1] = green_sum[i] + green  # viz: len
    return (red + green) % mod


def main():
    n, a, b = map(int, sys.stdin.read().split())
    print(count_sets(n, a, b))


main()
