import sys

# Plainly correct: check every pair i < j.
data = sys.stdin.read().split()
n, d = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
cnt = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[j] - a[i] >= d:
            cnt += 1
print(cnt)
