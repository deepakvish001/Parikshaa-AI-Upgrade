import sys

# Brute force: walk the queue into a Python list of values, swap list items 0-1, 2-3, ..., print.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, head = int(data[pos]), int(data[pos + 1])
    pos += 2
    v = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    order = []
    cur = head
    while cur != 0:
        order.append(v[cur])
        cur = nxt[cur]
    for i in range(0, n - 1, 2):
        order[i], order[i + 1] = order[i + 1], order[i]
    out.append(" ".join(map(str, order)))
print("\n".join(out))
