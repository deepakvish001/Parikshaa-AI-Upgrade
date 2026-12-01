import sys

# Brute force: walk the line once and copy the tickets into a list in line order.
# The k-th from the back is list[n - k] when k <= n.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, head, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    val = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    order = []
    cur = head
    while cur != 0:
        order.append(val[cur])
        cur = nxt[cur]
    out.append(str(order[n - k]) if k <= n else "none")
print("\n".join(out))
