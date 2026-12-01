import sys

# Bug: updates the answer when the gap is smaller OR EQUAL. The pointers only move forward, so every
# later triple is at least as dear in each shop: "<=" keeps the LAST triple with the best gap, the
# dearest one, instead of the cheapest.
data = sys.stdin.buffer.read().split()
n, m, p = int(data[0]), int(data[1]), int(data[2])
a = [int(x) for x in data[3:3 + n]]
b = [int(x) for x in data[3 + n:3 + n + m]]
c = [int(x) for x in data[3 + n + m:3 + n + m + p]]
i = j = k = 0
best = -1
pick = (0, 0, 0)
while True:
    lo = min(a[i], b[j], c[k])
    gap = max(a[i], b[j], c[k]) - lo
    if best < 0 or gap <= best:
        best = gap
        pick = (a[i], b[j], c[k])
    if a[i] == lo:
        i += 1
        if i == n:
            break
    elif b[j] == lo:
        j += 1
        if j == m:
            break
    else:
        k += 1
        if k == p:
            break
print(best)
print(*pick)
