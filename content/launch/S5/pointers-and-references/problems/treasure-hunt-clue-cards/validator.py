import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected n and s")
n, s = int(head[0]), int(head[1])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if not 1 <= s <= n:
    fail(f"s = {s} is outside 1..n")
val = [int(x) for x in lines[1].split()]
nxt = [int(x) for x in lines[2].split()]
if len(val) != n or len(nxt) != n:
    fail("line 2 and line 3 must have n numbers each")
for v in val:
    if not 1 <= v <= 10**6:
        fail(f"value {v} is outside 1..10^6")
for j in nxt:
    if not 0 <= j <= n:
        fail(f"next {j} is outside 0..n")
nxt = [0] + nxt
seen = set()
cur = s
while cur != 0:
    if cur in seen:
        fail("the chain from s comes back to a card it already visited")
    seen.add(cur)
    cur = nxt[cur]
