import sys

# Brute force: keep the path as a list and, before each step, search the whole list for the desk.
# The search is O(length), so a long visit costs O(n^2).
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, s = int(data[pos]), int(data[pos + 1])
    pos += 2
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    path = []
    cur = s
    ans = -1
    while cur != 0:
        if cur in path:
            ans = cur
            break
        path.append(cur)
        cur = nxt[cur]
    out.append(str(ans))
print("\n".join(out))
