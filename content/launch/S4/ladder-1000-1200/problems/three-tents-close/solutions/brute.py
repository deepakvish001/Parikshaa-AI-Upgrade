import sys

# Plainly correct: try every 3 sites i < j < k and check that the 2 outer ones are at most d
# apart. Since the marks never decrease, the outer ones are i and k.
data = sys.stdin.read().split()
n, d = int(data[0]), int(data[1])
x = [int(v) for v in data[2:2 + n]]
ans = 0
for i in range(n):
    for k in range(i + 2, n):
        if x[k] - x[i] > d:
            break
        for j in range(i + 1, k):
            ans += 1
print(ans)
