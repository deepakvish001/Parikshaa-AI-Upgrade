import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 4:
    fail(f"expected 4 lines, got {len(lines)}")
n = int(lines[0])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
heads = [int(x) for x in lines[1].split()]
if len(heads) != 2:
    fail("line 2: expected a and b")
a, b = heads
if not 0 <= a <= n or not 0 <= b <= n:
    fail("a and b must be in 0..n")
if a == 0 and b == 0:
    fail("both routes are empty")
tm = [int(x) for x in lines[2].split()]
nxt = [int(x) for x in lines[3].split()]
if len(tm) != n or len(nxt) != n:
    fail(f"expected {n} times and {n} links")
if any(not 1 <= x <= 1440 for x in tm):
    fail("a time is outside 1..1440")
if any(not 0 <= x <= n for x in nxt):
    fail("a link is outside 0..n")
tm = [0] + tm
nxt = [0] + nxt
seen = [False] * (n + 1)
count = 0
for name, h in (("A", a), ("B", b)):
    cur, prev = h, 0
    while cur != 0:
        if seen[cur]:
            fail(f"route {name}: packet {cur} appears twice")
        seen[cur] = True
        count += 1
        if prev and tm[prev] > tm[cur]:
            fail(f"route {name}: not sorted at packet {cur}")
        prev, cur = cur, nxt[cur]
if count != n:
    fail(f"the two routes hold {count} packets, not n = {n}")
