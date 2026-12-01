import sys

# Brute force: cut the time line at every l and r. In each small piece between two neighbouring cut points the
# number of watchers does not change, so count it by checking every student. The peak is the biggest count,
# and pieces with at least k watchers add their length.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    pos += 2
    views = []
    for _ in range(n):
        views.append((int(data[pos]), int(data[pos + 1])))
        pos += 2
    cuts = sorted(set(x for v in views for x in v))
    peak = 0
    crowded = 0
    for a, b in zip(cuts, cuts[1:]):
        c = sum(1 for l, r in views if l <= a and b <= r)
        peak = max(peak, c)
        if c >= k:
            crowded += b - a
    out.append(f"{peak} {crowded}")
print("\n".join(out))
