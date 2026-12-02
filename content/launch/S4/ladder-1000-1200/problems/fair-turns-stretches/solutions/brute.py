import sys

# Plainly correct: for every first sack l, walk r = l, l + 1, ... and keep both brothers' totals.
data = sys.stdin.read().split()
n = int(data[0])
w = [0] + [int(x) for x in data[1:1 + n]]
ans = 0
for l in range(1, n + 1):
    ramu = shamu = 0
    for r in range(l, n + 1):
        if r % 2 == 1:
            ramu += w[r]
        else:
            shamu += w[r]
        if ramu == shamu:
            ans += 1
print(ans)
