import sys

# Brute force: dp[j] = the farthest km reachable with exactly j stops, pumps taken in road order.
# O(n^2) per trip: correct, but far too slow for 10^5 pumps.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, dist, fuel = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    dp = [fuel] + [-1] * n
    for i in range(n):
        x, g = int(data[pos]), int(data[pos + 1])
        pos += 2
        for j in range(i, -1, -1):
            if dp[j] >= x:
                dp[j + 1] = max(dp[j + 1], dp[j] + g)
    ans = -1
    for j in range(n + 1):
        if dp[j] >= dist:
            ans = j
            break
    out.append(str(ans))
print("\n".join(out))
