import sys

# Plainly correct: try every stretch l..r, keep its peak with a running maximum as r grows, and
# count the stretch when L <= peak <= R.
data = sys.stdin.read().split()
n, L, R = int(data[0]), int(data[1]), int(data[2])
a = [int(x) for x in data[3:3 + n]]
count = 0
for l in range(n):
    peak = 0
    for r in range(l, n):
        peak = max(peak, a[r])
        if L <= peak <= R:
            count += 1
print(count)
