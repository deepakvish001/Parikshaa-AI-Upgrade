import sys

# Correct but too slow: cut the time line at every l and r and, for every small piece, count the watchers by
# checking all n students. Up to 10^5 pieces times 5 * 10^4 students is about 5 * 10^9 checks.
data = sys.stdin.buffer.read().split()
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
