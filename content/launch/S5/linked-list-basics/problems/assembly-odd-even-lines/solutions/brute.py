import sys

# Brute force: walk the line once and copy the roll numbers into two Python lists by position.
# No link is changed; it uses O(n) extra memory instead.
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
    out.append(" ".join(map(str, order[0::2] + order[1::2])))
print("\n".join(out))
