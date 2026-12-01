import sys

# Brute force: walk the queue once and copy the tokens into a list in queue order.
# The second middle of a list of length n is at index n // 2 (0-based).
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
    out.append(str(order[len(order) // 2]))
print("\n".join(out))
