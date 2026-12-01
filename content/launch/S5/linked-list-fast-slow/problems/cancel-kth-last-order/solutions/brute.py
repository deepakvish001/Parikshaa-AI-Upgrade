import sys

# Brute force: walk the book once and copy the amounts into a list in order,
# then delete index n - k (0-based), which is the k-th from the end.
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
    del order[n - k]
    out.append(" ".join(map(str, order)) if order else "empty")
print("\n".join(out))
