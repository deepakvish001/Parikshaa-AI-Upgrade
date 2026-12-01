import sys

# Brute force: walk the rake once and copy the codes into a list in rake order,
# then drop the first middle, which is index (n - 1) // 2 (0-based).
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, head = int(data[pos]), int(data[pos + 1])
    pos += 2
    val = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    order = []
    cur = head
    while cur != 0:
        order.append(val[cur])
        cur = nxt[cur]
    del order[(len(order) - 1) // 2]
    out.append(" ".join(map(str, order)) if order else "empty")
print("\n".join(out))
