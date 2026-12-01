import sys

# Brute force: keep the rake as a Python list and use slices. Each operation is O(n), so it is fast enough,
# but it is not a linked list: no link is changed.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, q, head = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    order = []
    cur = head
    while cur != 0:
        order.append(cur)
        cur = nxt[cur]
    for _ in range(q):
        l, r, p = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        piece = order[l - 1:r][::-1]
        rest = order[:l - 1] + order[r:]
        order = rest[:p] + piece + rest[p:]
    out.append(" ".join(map(str, order)))
print("\n".join(out))
