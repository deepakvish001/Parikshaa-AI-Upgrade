import sys

# Brute force: walk the string into a Python list, then flip blocks 0, 2, 4, ... of k items (a short last
# block too, if its turn is a flip) and keep blocks 1, 3, 5, .... No link is changed.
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
    res = []
    for g, s in enumerate(range(0, n, k)):
        block = order[s:s + k]
        res += block[::-1] if g % 2 == 0 else block
    out.append(" ".join(map(str, res)))
print("\n".join(out))
