import sys

# Plainly correct: try every start minute for the chai, make those k minutes alert, and count
# every happy customer of the whole day again from scratch. Keep the largest count.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
c = [int(x) for x in data[2:2 + n]]
t = [int(x) for x in data[2 + n:2 + 2 * n]]
best = None
for s in range(0, n - k + 1):
    happy = 0
    for i in range(n):
        if t[i] == 0 or s <= i < s + k:
            happy += c[i]
    if best is None or happy > best:
        best = happy
print(best)
