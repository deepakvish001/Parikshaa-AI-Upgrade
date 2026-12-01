import sys

# Brute force: walk the line into a Python list, then cut it into groups of 1, 2, 3, ... and reverse
# each full group, and the short last group only if its length is even.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, head = int(data[pos]), int(data[pos + 1])
    pos += 2
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    order = []
    cur = head
    while cur != 0:
        order.append(cur)
        cur = nxt[cur]
    res = []
    i, size = 0, 1
    while i < n:
        group = order[i:i + size]
        if len(group) == size or len(group) % 2 == 0:
            group = group[::-1]
        res += group
        i += size
        size += 1
    out.append(" ".join(map(str, res)))
print("\n".join(out))
