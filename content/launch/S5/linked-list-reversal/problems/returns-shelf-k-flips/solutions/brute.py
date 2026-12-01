import sys

# Brute force: walk the shelf into a Python list, reverse every full block of k items, print.
# No link is changed.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k, head = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    order = []
    cur = head
    while cur != 0:
        order.append(cur)
        cur = nxt[cur]
    res = []
    for s in range(0, n, k):
        block = order[s:s + k]
        res += block[::-1] if len(block) == k else block
    out.append(" ".join(map(str, res)))
print("\n".join(out))
