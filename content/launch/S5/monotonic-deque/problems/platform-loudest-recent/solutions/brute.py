import sys

# Brute force: for every announcement, look back at every earlier one still within w seconds.
data = sys.stdin.read().split()
n, w = int(data[0]), int(data[1])
g = [int(x) for x in data[2:2 + n]]
v = [int(x) for x in data[2 + n:2 + 2 * n]]
t = []
now = 0
for x in g:
    now += x
    t.append(now)
out = []
for i in range(n):
    best = 0
    for j in range(i + 1):
        if t[i] - t[j] <= w:
            best = max(best, v[j])
    out.append(str(best))
print("\n".join(out))
