import sys

# Wrong: keeps a common part when lo <= hi, so two slots that only touch (one ends at 5,
# the other starts at 5) give an empty slot "5 5" that nobody can play in.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    pos += 2
    a = []
    for _ in range(n):
        a.append((int(data[pos]), int(data[pos + 1])))
        pos += 2
    b = []
    for _ in range(m):
        b.append((int(data[pos]), int(data[pos + 1])))
        pos += 2
    i = j = 0
    res = []
    while i < n and j < m:
        lo = max(a[i][0], b[j][0])
        hi = min(a[i][1], b[j][1])
        if lo <= hi:
            res.append((lo, hi))
        if a[i][1] < b[j][1]:
            i += 1
        else:
            j += 1
    out.append(str(len(res)))
    for lo, hi in res:
        out.append(f"{lo} {hi}")
print("\n".join(out))
