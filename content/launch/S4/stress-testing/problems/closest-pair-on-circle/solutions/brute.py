import sys

# Plainly correct: for every pair of different lamps, the distance is the shorter of the 2 ways
# around the track; keep the smallest.
data = sys.stdin.read().split()
n, L = int(data[0]), int(data[1])
p = [int(x) for x in data[2:2 + n]]
ans = L
for i in range(n):
    for j in range(i + 1, n):
        d = abs(p[i] - p[j])
        ans = min(ans, d, L - d)
print(ans)
