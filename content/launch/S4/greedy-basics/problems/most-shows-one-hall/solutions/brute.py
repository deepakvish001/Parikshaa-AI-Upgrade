import sys

# Plainly correct for small n: try every subset of shows. Keep the subsets with no clash
# (in time order, each show starts at or after the previous one ends). Among the largest,
# take the one whose (end, id) list in time order is smallest, as the statement asks.
data = sys.stdin.read().split()
n = int(data[0])
s = [int(data[1 + 2 * i]) for i in range(n)]
e = [int(data[2 + 2 * i]) for i in range(n)]
best = None
for mask in range(1 << n):
    sel = sorted((i for i in range(n) if mask >> i & 1), key=lambda i: (e[i], i))
    if any(s[sel[j]] < e[sel[j - 1]] for j in range(1, len(sel))):
        continue
    key = (-len(sel), [(e[i], i) for i in sel])
    if best is None or key < best[0]:
        best = (key, sel)
sel = best[1]
print(len(sel))
print(" ".join(str(i + 1) for i in sel))
