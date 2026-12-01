import sys

# Brute force: try every player as the least fit member, sort the runs of all players at least as fit,
# and take the k largest. O(n^2 log n): correct, but far too slow for 10^5 players.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    pos += 2
    ps = []
    for _ in range(n):
        ps.append((int(data[pos]), int(data[pos + 1])))
        pos += 2
    best = 0
    for r0, f0 in ps:
        others = sorted((r for r, f in ps if f >= f0), reverse=True)
        best = max(best, sum(others[:k]) * f0)
    out.append(str(best))
print("\n".join(out))
