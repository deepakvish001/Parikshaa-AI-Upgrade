import sys

# Brute force: try every subset of sessions to keep (n is small in the brute groups) and take the
# biggest subset with no clash. Two sessions clash when max(l) < min(r): touching is fine.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    b = []
    for _ in range(n):
        b.append((int(data[pos]), int(data[pos + 1])))
        pos += 2
    clash = [[max(b[i][0], b[j][0]) < min(b[i][1], b[j][1]) for j in range(n)] for i in range(n)]
    best = 0
    for mask in range(1 << n):
        idx = [i for i in range(n) if mask >> i & 1]
        if len(idx) <= best:
            continue
        if all(not clash[idx[x]][idx[y]] for x in range(len(idx)) for y in range(x + 1, len(idx))):
            best = len(idx)
    out.append(str(n - best))
print("\n".join(out))
