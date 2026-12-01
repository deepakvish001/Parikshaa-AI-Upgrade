import sys

# Brute force: walk the route into a Python list of values and print it backwards. No link is changed.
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
    out.append(" ".join(map(str, order[::-1])))
print("\n".join(out))
