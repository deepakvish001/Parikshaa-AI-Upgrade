import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 4:
    fail(f"expected 4 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected n and k")
n, k = int(head[0]), int(head[1])
if not 1 <= n <= 30000:
    fail(f"n = {n} is outside 1..30000")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..n")
w = [int(x) for x in lines[1].split()]
nxt = [int(x) for x in lines[2].split()]
heads = [int(x) for x in lines[3].split()]
if len(w) != n or len(nxt) != n or len(heads) != k:
    fail("wrong count of numbers on lines 2-4")
for x in w:
    if not 1 <= x <= 10**9:
        fail(f"load {x} is outside 1..10^9")
for j in nxt:
    if not 0 <= j <= n:
        fail(f"next {j} is outside 0..n")
nxt = [0] + nxt
used = set()
for h in heads:
    if not 1 <= h <= n:
        fail(f"head {h} is outside 1..n")
    cur = h
    while cur != 0:
        if cur in used:
            fail("two trains share a van, or a train loops")
        used.add(cur)
        cur = nxt[cur]
