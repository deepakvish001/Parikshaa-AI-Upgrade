import sys

# Brute force: walk the chain and copy each token that differs from the last one copied.
# No link is changed; it uses O(n) extra memory instead.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, head = int(data[pos]), int(data[pos + 1])
    pos += 2
    tok = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    keep = []
    cur = head
    while cur != 0:
        if not keep or keep[-1] != tok[cur]:
            keep.append(tok[cur])
        cur = nxt[cur]
    out.append(str(n - len(keep)))
    out.append(" ".join(map(str, keep)))
print("\n".join(out))
