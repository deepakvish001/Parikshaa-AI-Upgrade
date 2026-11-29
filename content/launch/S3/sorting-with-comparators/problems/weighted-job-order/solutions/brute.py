import sys

# Plainly correct, with no idea about ratios: try every order with a DP over subsets.
# best[mask] = the smallest cost of running the jobs in mask first, in some order. The jobs in
# mask finish at time T(mask), so adding job j next costs w_j * (T(mask) + t_j). O(2^n * n),
# for the small tests only (n <= 14).
MOD = 10**9 + 7
data = sys.stdin.read().split()
n = int(data[0])
t = [int(data[1 + 2 * i]) for i in range(n)]
w = [int(data[2 + 2 * i]) for i in range(n)]
FULL = 1 << n
INF = float("inf")
best = [INF] * FULL
span = [0] * FULL
best[0] = 0
for mask in range(1, FULL):
    low = (mask & -mask).bit_length() - 1
    span[mask] = span[mask & (mask - 1)] + t[low]
for mask in range(FULL):
    if best[mask] == INF:
        continue
    for j in range(n):
        if not mask >> j & 1:
            nxt = mask | 1 << j
            cost = best[mask] + w[j] * (span[mask] + t[j])
            if cost < best[nxt]:
                best[nxt] = cost
print(best[FULL - 1] % MOD)
