import sys

# Brute force: the same DP, but every best[i] scans all j in the window (O(n * k)).
data = sys.stdin.read().split()
n, k, c = int(data[0]), int(data[1]), int(data[2])
a = [int(x) for x in data[3:3 + n]]
best = []
for i in range(n):
    carry = 0
    for j in range(max(0, i - k), i):
        carry = max(carry, best[j] - c * (i - j))
    best.append(a[i] + carry)
print(max(best))
