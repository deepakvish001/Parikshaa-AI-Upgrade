import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 3:
    fail("expected at least 3 lines")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected n q")
n, q = map(int, head)
if not 1 <= n <= 20000:
    fail(f"n = {n} is outside 1..2*10^4")
if not 1 <= q <= 50:
    fail(f"q = {q} is outside 1..50")
if len(lines) != 2 + q:
    fail(f"expected {2 + q} lines, got {len(lines)}")
a = lines[1].split()
if len(a) != n:
    fail(f"line 2: expected {n} numbers, got {len(a)}")
for v in a:
    x = int(v)
    if not 0 <= x <= 10**9:
        fail(f"earning {x} is outside 0..10^9")
total = 0
for i in range(q):
    parts = lines[2 + i].split()
    if len(parts) != 3:
        fail(f"line {3 + i}: expected l r k")
    l, r, k = map(int, parts)
    if not 1 <= l <= r <= n:
        fail(f"line {3 + i}: need 1 <= l <= r <= n")
    if not 1 <= k <= r - l + 1:
        fail(f"line {3 + i}: k = {k} is outside 1..{r - l + 1}")
    total += r - l + 1
if total > 10**6:
    fail("the total length of the ranges is above 10^6")
