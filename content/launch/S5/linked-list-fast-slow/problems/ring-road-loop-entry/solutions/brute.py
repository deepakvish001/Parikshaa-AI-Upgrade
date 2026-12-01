import sys

# Brute force: remember the step at which each stop was first reached (a visited array).
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, s = int(data[pos]), int(data[pos + 1])
    pos += 2
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    seen = [False] * (n + 1)
    prev = 0
    cur = s
    while cur != 0 and not seen[cur]:
        seen[cur] = True
        prev = cur
        cur = nxt[cur]
    if cur == 0:
        out.append("-1")
    else:
        # cur is the first stop reached twice: the entry. prev is the stop whose arrow brought us back.
        out.append(f"{cur} {prev}")
print("\n".join(out))
