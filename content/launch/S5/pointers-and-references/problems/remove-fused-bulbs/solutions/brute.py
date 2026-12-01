import sys

# Brute force: walk the string once and copy the bulbs to keep into a new Python list.
# No link is changed; it uses O(n) extra memory instead.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, head, v = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    col = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    keep = []
    cur = head
    while cur != 0:
        if col[cur] != v:
            keep.append(cur)
        cur = nxt[cur]
    out.append(" ".join(map(str, keep)) if keep else "EMPTY")
print("\n".join(out))
