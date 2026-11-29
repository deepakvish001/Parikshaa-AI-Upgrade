import sys

# Wrong: checks a[i] - a[i - 1] <= d without abs, so a big DROP (a negative difference)
# is taken as calm and two stretches are glued together.
data = sys.stdin.buffer.read().split()
n, d = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
best = 1
cur = 1
for i in range(1, n):
    if a[i] - a[i - 1] <= d:
        cur += 1
    else:
        cur = 1
    best = max(best, cur)
print(best)
