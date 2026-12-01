import sys

# Brute force: first copy the chain into a Python list in order, then scan the list.
data = sys.stdin.read().split()
t = int(data[0])
p = 1
out = []
for _ in range(t):
    n, head, x = int(data[p]), int(data[p + 1]), int(data[p + 2])
    p += 3
    run = [0] + [int(v) for v in data[p:p + n]]
    p += n
    nxt = [0] + [int(v) for v in data[p:p + n]]
    p += n
    order = []
    cur = head
    while cur != 0:
        order.append(run[cur])
        cur = nxt[cur]
    found = [i + 1 for i in range(len(order)) if order[i] == x]
    out.append(" ".join(map(str, [len(found)] + found)))
print("\n".join(out))
