import sys

# Brute force: walk the list into a Python list, then take from the front and the back in turn.
# No link is changed.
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
    i, j = 0, n - 1
    while i <= j:
        res.append(order[i])
        if i != j:
            res.append(order[j])
        i += 1
        j -= 1
    out.append(" ".join(map(str, res)))
print("\n".join(out))
