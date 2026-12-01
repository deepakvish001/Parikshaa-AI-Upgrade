import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 4:
    fail(f"expected 4 lines, got {len(lines)}")
head_line = lines[0].split()
if len(head_line) != 2:
    fail("line 1: expected n and q")
n, q = int(head_line[0]), int(head_line[1])
if not 1 <= n <= 50000 or not 1 <= q <= 50000:
    fail(f"n = {n}, q = {q}: each must be in 1..50000")
h = lines[1].split()
if len(h) != 1:
    fail("line 2: expected h")
h = int(h[0])
if not 1 <= h <= n:
    fail(f"h = {h} is outside 1..n")
nxt = [int(v) for v in lines[2].split()]
if len(nxt) != n:
    fail(f"line 3: expected {n} numbers, got {len(nxt)}")
nxt = [0] + nxt
for i in range(1, n + 1):
    if not 0 <= nxt[i] <= n:
        fail(f"next[{i}] = {nxt[i]} is outside 0..n")
seen = [False] * (n + 1)
cur, steps = h, 0
while cur != 0:
    if seen[cur]:
        fail(f"the chain from h repeats coach {cur}")
    seen[cur] = True
    steps += 1
    cur = nxt[cur]
if steps != n:
    fail(f"the chain from h has {steps} coaches, not n = {n}")
xs = [int(v) for v in lines[3].split()]
if len(xs) != q:
    fail(f"line 4: expected {q} numbers, got {len(xs)}")
for k, x in enumerate(xs, start=1):
    if not 0 <= x <= n + k - 1:
        fail(f"operation {k}: x = {x} is not 0 and not a coach in the rake yet")
