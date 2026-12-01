import sys

# Brute force: dynamic programming over the target heights. Some best plan uses only
# heights that already appear in the input, so try those. best[j] = the cheapest cost
# for the slabs so far when the last slab ends at height vals[j] or lower.


def cheapest_cost(a):
    vals = sorted(set(a))
    best = [abs(a[0] - v) for v in vals]
    for j in range(1, len(vals)):
        best[j] = min(best[j], best[j - 1])
    for x in a[1:]:
        cur = [best[j] + abs(x - vals[j]) for j in range(len(vals))]
        for j in range(1, len(vals)):
            cur[j] = min(cur[j], cur[j - 1])
        best = cur
    return best[-1]


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    out.append(str(cheapest_cost(a)))
print("\n".join(out))
