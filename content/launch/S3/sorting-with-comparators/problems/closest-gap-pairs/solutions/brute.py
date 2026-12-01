import sys

# Plainly correct, no sorting trick: look at every pair of towers, keep the smallest distance and
# every pair that has it, then order the pairs by their west tower. O(n^2).
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
best = None
found = []
for i in range(n):
    for j in range(i + 1, n):
        lo, hi = min(a[i], a[j]), max(a[i], a[j])
        d = hi - lo
        if best is None or d < best:
            best, found = d, [(lo, hi)]
        elif d == best:
            found.append((lo, hi))
found.sort()
print(best, len(found))
for lo, hi in found:
    print(lo, hi)
