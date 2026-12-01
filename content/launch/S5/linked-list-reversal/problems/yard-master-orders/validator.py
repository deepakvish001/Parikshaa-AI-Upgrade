import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 2:
    fail("input too short")
head = lines[0].split()
if len(head) != 3:
    fail("first line: expected n q h")
n, q, h = map(int, head)
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if not 1 <= q <= 30000:
    fail(f"q = {q} is outside 1..30000")
if not 1 <= h <= n:
    fail(f"h = {h} is outside 1..n")
if len(lines) != 2 + q:
    fail(f"expected {2 + q} lines, got {len(lines)}")
nxt = [int(x) for x in lines[1].split()]
if len(nxt) != n:
    fail(f"expected {n} links")
nxt = [0] + nxt
if any(not 0 <= x <= n for x in nxt):
    fail("a link is outside 0..n")
seen = [False] * (n + 1)
cur, steps = h, 0
while cur != 0:
    if seen[cur]:
        fail(f"the chain repeats coach {cur}")
    seen[cur] = True
    steps += 1
    cur = nxt[cur]
if steps != n:
    fail(f"the chain from h has {steps} coaches, not {n}")
total = 0
for i in range(q):
    parts = lines[2 + i].split()
    if len(parts) != 2:
        fail(f"order {i + 1}: expected l r")
    l, r = map(int, parts)
    if not 1 <= l <= r <= n:
        fail(f"order {i + 1}: need 1 <= l <= r <= n, got {l} {r}")
    total += r
if total > 2000000:
    fail(f"the sum of r is {total} > 2000000")
