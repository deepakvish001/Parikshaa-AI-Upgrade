import sys


def count_splits(n, weight):
    # Return the number of best ways to pair the bricks, modulo 998244353.
    mod = 998244353
    a = sorted(weight)
    limit = max(a[i] + a[n - 1 - i] for i in range(n // 2))
    result = 1
    k = 0
    while k < n and 2 * a[n - 1 - k] > limit:
        free = sum(1 for v in a if v <= limit - a[n - 1 - k]) - k
        result = result * free % mod  # viz: heavy
        k += 1
    for choices in range(n - 2 * k - 1, 0, -2):
        result = result * choices % mod  # viz: light
    return result


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(count_splits(n, [int(x) for x in data[1:n + 1]]))


from bisect import bisect_right

main()
