import sys

# Brute force: walk the roster into a Python list, then rotate the list by k % n with slicing.
# No link is changed; it uses O(n) extra memory instead.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, head, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    badge = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    order = []
    cur = head
    while cur != 0:
        order.append(badge[cur])
        cur = nxt[cur]
    r = k % n
    order = order[n - r:] + order[:n - r]
    out.append(" ".join(map(str, order)))
print("\n".join(out))
