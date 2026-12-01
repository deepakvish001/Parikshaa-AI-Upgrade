import sys

# Brute force: walk the chain once and copy the copy numbers into two Python lists.
# No link is changed; it uses O(n) extra memory instead.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, head, x = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    marks = [0] + [int(v) for v in data[pos:pos + n]]
    pos += n
    nxt = [0] + [int(v) for v in data[pos:pos + n]]
    pos += n
    low, high = [], []
    cur = head
    while cur != 0:
        (low if marks[cur] < x else high).append(cur)
        cur = nxt[cur]
    out.append(" ".join(map(str, low + high)))
print("\n".join(out))
