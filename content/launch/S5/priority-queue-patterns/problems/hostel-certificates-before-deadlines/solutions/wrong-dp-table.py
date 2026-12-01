import sys

# SLOW: the correct table dp[j] = fewest days for j courses, but O(n^2): about 2.5 * 10^9 steps
# for 7 * 10^4 courses.
data = sys.stdin.buffer.read().split()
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
            v = dp[j] + d
            if v <= e and v < dp[j + 1]:
                dp[j + 1] = v
    k = n
    while dp[k] == INF:
        k -= 1
    out.append(f"{k} {dp[k]}")
print("\n".join(out))
