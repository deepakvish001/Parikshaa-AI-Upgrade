import sys

# Brute force: walk the line into a Python list of values, reverse the slice l..r, print. No link changes.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, head, l, r = (int(x) for x in data[pos:pos + 4])
    pos += 4
    v = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    order = []
    cur = head
    while cur != 0:
        order.append(v[cur])
        cur = nxt[cur]
    order[l - 1:r] = order[l - 1:r][::-1]
    out.append(" ".join(map(str, order)))
print("\n".join(out))
