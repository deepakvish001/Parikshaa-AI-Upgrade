import sys

# Plainly correct, no greedy idea: over all subsets of jars, good[mask] says whether those
# jars fit on 1 shelf (max - min <= d). best[mask] = fewest shelves for the jars in mask,
# trying every good shelf that contains the lowest jar of mask. O(3^n), tiny tests only.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, d = int(data[pos]), int(data[pos + 1])
    a = [int(x) for x in data[pos + 2:pos + 2 + n]]
    pos += 2 + n
    full = (1 << n) - 1
    good = [False] * (1 << n)
    for mask in range(1, 1 << n):
        vals = [a[i] for i in range(n) if mask >> i & 1]
        good[mask] = max(vals) - min(vals) <= d
    best = [0] + [n + 1] * full
    for mask in range(1, 1 << n):
        low = mask & -mask
        sub = mask
        while sub:
            if sub & low and good[sub]:
                best[mask] = min(best[mask], best[mask ^ sub] + 1)
            sub = (sub - 1) & mask
    out.append(str(best[full]))
print("\n".join(out))
