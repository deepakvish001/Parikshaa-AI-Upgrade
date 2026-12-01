import sys

# Brute force: walk the order into a Python list, reverse the first k items of the list, print.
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
    order = order[:k][::-1] + order[k:]
    out.append(" ".join(map(str, order)))
print("\n".join(out))
