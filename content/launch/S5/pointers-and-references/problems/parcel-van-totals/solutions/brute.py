import sys

# Brute force: first collect the van numbers of the train into a list, then count and add.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
w = [0] + [int(x) for x in data[2:2 + n]]
nxt = [0] + [int(x) for x in data[2 + n:2 + 2 * n]]
out = []
for q in range(k):
    h = int(data[2 + 2 * n + q])
    vans = []
    cur = h
    while cur != 0:
        vans.append(cur)
        cur = nxt[cur]
    out.append(f"{len(vans)} {sum(w[c] for c in vans)}")
print("\n".join(out))
