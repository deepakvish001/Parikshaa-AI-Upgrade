import sys

# Plainly correct for small trays: try "no swap", and every bangle swapped for every
# useful design: each design already on the tray, and the smallest design from 1 to m
# that is not on the tray (every missing design acts the same, so 1 of them is enough).
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    a = [int(x) for x in data[pos + 2:pos + 2 + n]]
    pos += 2 + n
    cands = set(a)
    v = 1
    while v <= m and v in cands:
        v += 1
    if v <= m:
        cands.add(v)
    best = len(set(a))
    for i in range(n):
        for c in cands:
            b = a[:]
            b[i] = c
            best = max(best, len(set(b)))
    out.append(str(best))
print("\n".join(out))
