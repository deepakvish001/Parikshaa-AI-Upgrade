import sys

# Brute force: walk the batting order once and copy the numbers into a list,
# then the first half is the first (n + 1) // 2 numbers and the rest is the second half.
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
    m = (n + 1) // 2
    first, second = order[:m], order[m:]
    out.append(" ".join(map(str, first)))
    out.append(" ".join(map(str, second)) if second else "empty")
print("\n".join(out))
