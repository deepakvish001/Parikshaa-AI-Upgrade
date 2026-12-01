import sys

# Brute force: cut the time line at every slot end. A small piece between two neighbouring cut points is
# free for both if some slot of Meera and some slot of Kabir cover it. Neighbouring free pieces are joined.
data = sys.stdin.read().split()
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
    cuts = sorted(set(x for s in a + b for x in s))
    res = []
    for p, q in zip(cuts, cuts[1:]):
        if any(l <= p and q <= r for l, r in a) and any(l <= p and q <= r for l, r in b):
            if res and res[-1][1] == p:
                res[-1][1] = q
            else:
                res.append([p, q])
    out.append(str(len(res)))
    for lo, hi in res:
        out.append(f"{lo} {hi}")
print("\n".join(out))
