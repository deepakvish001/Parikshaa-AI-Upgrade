import sys


def count_rides(k, c):
    # Return the number of rides with a total divisible by k.
    n = len(c)
    pre = [0] * (2 * n + 1)
    for j in range(2 * n):
        pre[j + 1] = (pre[j] + c[j % n]) % k
    window = {}
    for j in range(1, n + 1):
        window[pre[j]] = window.get(pre[j], 0) + 1
    rides = 0
    for s in range(n):
        rides += window.get(pre[s], 0)  # viz: start
        window[pre[s + 1]] -= 1
        if s + n + 1 <= 2 * n:
            window[pre[s + n + 1]] = window.get(pre[s + n + 1], 0) + 1
    if sum(c) % k == 0:
        rides -= n - 1
    return rides


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[:2]
    print(count_rides(k, data[2:]))


main()
