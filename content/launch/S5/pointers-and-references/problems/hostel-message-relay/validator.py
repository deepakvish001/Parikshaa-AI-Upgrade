import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
head = lines[0].split() if lines else []
if len(head) != 2:
    fail("line 1: expected n and q")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 1000:
    fail(f"n = {n} is outside 1..1000")
if not 1 <= q <= 1000:
    fail(f"q = {q} is outside 1..1000")
if len(lines) != 3 + q:
    fail(f"expected {3 + q} lines, got {len(lines)}")
val = [int(x) for x in lines[1].split()]
nxt = [int(x) for x in lines[2].split()]
if len(val) != n or len(nxt) != n:
    fail("lines 2 and 3 must have n numbers")
for v in val:
    if not 1 <= v <= 10**6:
        fail(f"room {v} is outside 1..10^6")
for j in nxt:
    if not 0 <= j <= n:
        fail(f"next {j} is outside 0..n")
nxt = [0] + nxt
# no loop anywhere: every walk reaches 0 within n moves
state = [0] * (n + 1)  # 0 new, 1 on the current walk, 2 done
for i in range(1, n + 1):
    path = []
    cur = i
    while cur != 0 and state[cur] == 0:
        state[cur] = 1
        path.append(cur)
        cur = nxt[cur]
    if cur != 0 and state[cur] == 1:
        fail("the forwarding has a loop")
    for x in path:
        state[x] = 2
for t in range(q):
    p = lines[3 + t].split()
    if len(p) != 2:
        fail(f"query {t + 1}: expected s and k")
    s, k = int(p[0]), int(p[1])
    if not 1 <= s <= n:
        fail(f"query {t + 1}: s = {s} is outside 1..n")
    if not 1 <= k <= 10000:
        fail(f"query {t + 1}: k = {k} is outside 1..10000")
