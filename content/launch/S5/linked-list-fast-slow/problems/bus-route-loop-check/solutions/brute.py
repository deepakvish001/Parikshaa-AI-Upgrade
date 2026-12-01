import sys

# Brute force: follow the route and mark every stop seen in a visited array.
# Reaching a stop that is already marked means a loop; reaching 0 means the route ends.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, head = int(data[pos]), int(data[pos + 1])
    pos += 2
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    seen = [False] * (n + 1)
    cur = head
    loop = False
    while cur != 0:
        if seen[cur]:
            loop = True
            break
        seen[cur] = True
        cur = nxt[cur]
    out.append("YES" if loop else "NO")
print("\n".join(out))
