import sys

# Plainly correct: compare every pair of codes place by place.
data = sys.stdin.read().split()
n, L = int(data[0]), int(data[1])
codes = data[2:2 + n]
ans = 0
for i in range(n):
    for j in range(i + 1, n):
        diff = sum(1 for p in range(L) if codes[i][p] != codes[j][p])
        if diff == 1:
            ans += 1
print(ans)
