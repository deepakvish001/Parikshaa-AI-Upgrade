import sys

# Plainly correct: try every 3 positions i < j < k and check the total.
# About n^3 / 6 checks: only held to the small tests.
data = sys.stdin.read().split()
n, t = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
count = 0
for i in range(n):
    for j in range(i + 1, n):
        for k in range(j + 1, n):
            if a[i] + a[j] + a[k] == t:
                count += 1
print(count)
