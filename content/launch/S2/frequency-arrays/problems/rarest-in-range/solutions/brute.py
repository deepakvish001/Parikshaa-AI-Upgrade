import sys

# Brute force: for every code on the shelf, count it again over the whole list.
data = sys.stdin.read().split()
n, lo, hi = int(data[0]), int(data[1]), int(data[2])
a = [int(x) for x in data[3:3 + n]]
best, best_count = -1, 0
for v in sorted(set(a)):
    if lo <= v <= hi:
        c = a.count(v)
        if best == -1 or c < best_count:
            best, best_count = v, c
print(best)
