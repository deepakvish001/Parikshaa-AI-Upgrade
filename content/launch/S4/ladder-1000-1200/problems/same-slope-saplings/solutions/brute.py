import sys

# Plainly correct: check every pair i < j with the rule from the statement.
data = sys.stdin.read().split()
n = int(data[0])
a = [0] + [int(x) for x in data[1:1 + n]]
ans = 0
for i in range(1, n + 1):
    for j in range(i + 1, n + 1):
        if a[j] - a[i] == j - i:
            ans += 1
print(ans)
