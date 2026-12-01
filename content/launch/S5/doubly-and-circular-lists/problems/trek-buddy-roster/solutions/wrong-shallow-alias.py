import sys

# Wrong: a shallow copy. The copy ids n+1..2n are just new NAMES for the old cards
# (copy n+1+k is the k-th old card itself), so the copy and the original share every field:
# a change to one shows up in the other, and the copy's arrows point at old ids.
data = sys.stdin.read().split()
n, head = int(data[0]), int(data[1])
val = [0] + [int(x) for x in data[2:2 + n]]
nxt = [0] + [int(x) for x in data[2 + n:2 + 2 * n]]
bud = [0] + [int(x) for x in data[2 + 2 * n:2 + 3 * n]]
alias = list(range(n + 1)) + [0] * n
p, k = head, 0
while p != 0:
    alias[n + 1 + k] = p
    p = nxt[p]
    k += 1
q = int(data[2 + 3 * n])
pos = 3 + 3 * n
out = []
for _ in range(q):
    op, x = data[pos], alias[int(data[pos + 1])]
    if op in ("val", "bud", "nxt"):
        out.append({"val": val, "bud": bud, "nxt": nxt}[op][x])
        pos += 2
    else:
        (val if op == "setval" else bud)[x] = int(data[pos + 2])
        pos += 3
print("\n".join(map(str, out)))
