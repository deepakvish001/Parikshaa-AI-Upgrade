import sys

# Exact for small n, without trusting the exchange rule: a DP over subsets. dp[mask] is the least
# fine for doing exactly the orders in mask first; the order added last finishes at time sum(mask).
data = sys.stdin.read().split()
n = int(data[0])
t = [int(v) for v in data[1:1 + n]]
w = [int(v) for v in data[1 + n:1 + 2 * n]]
full = (1 << n) - 1
span = [0] * (1 << n)
for mask in range(1, 1 << n):
    low = (mask & -mask).bit_length() - 1
    span[mask] = span[mask & (mask - 1)] + t[low]
INF = float("inf")
dp = [INF] * (1 << n)
dp[0] = 0
for mask in range(1, 1 << n):
    best = INF
    m = mask
    while m:
        low = m & -m
        i = low.bit_length() - 1
        v = dp[mask ^ low] + w[i] * span[mask]
        if v < best:
            best = v
        m ^= low
    dp[mask] = best
print(dp[full])
