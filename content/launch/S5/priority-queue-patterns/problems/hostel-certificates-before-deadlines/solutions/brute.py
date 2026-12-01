import sys

# Brute force: sort by deadline, then dp[j] = the fewest total days for a plan of exactly j courses
# (any plan can be done in deadline order). O(n^2) per season: correct, but too slow for 10^5 courses.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
INF = float("inf")
for _ in range(t):
    n = int(data[pos])
    pos += 1
    cs = []
    for _ in range(n):
        cs.append((int(data[pos + 1]), int(data[pos])))
        pos += 2
    cs.sort()
    dp = [0] + [INF] * n
    for i, (e, d) in enumerate(cs):
        for j in range(i, -1, -1):
            if dp[j] + d <= e and dp[j] + d < dp[j + 1]:
                dp[j + 1] = dp[j] + d
    k = max(j for j in range(n + 1) if dp[j] < INF)
    out.append(f"{k} {dp[k]}")
print("\n".join(out))
