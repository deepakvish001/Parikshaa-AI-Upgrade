import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 2:
    fail("expected at least 2 lines")
head = lines[0].split(" ")
if len(head) != 2:
    fail("line 1: expected n and q")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 2000:
    fail(f"n = {n} is outside 1..2000")
if not 0 <= q <= 2000:
    fail(f"q = {q} is outside 0..2000")
if len(lines) != 2 + q:
    fail(f"expected {2 + q} lines, got {len(lines)}")
vals = lines[1].split(" ")
if len(vals) != n:
    fail(f"line 2: expected {n} numbers, got {len(vals)}")
for p in vals:
    if not -10**9 <= int(p) <= 10**9:
        fail(f"value {p} is outside -10^9..10^9")
for k in range(q):
    parts = lines[2 + k].split(" ")
    if len(parts) != 3:
        fail(f"line {3 + k}: expected l r x")
    l, r, x = map(int, parts)
    if not 1 <= l <= r <= n:
        fail(f"line {3 + k}: need 1 <= l <= r <= n, got {l} {r}")
    if not -10**9 <= x <= 10**9:
        fail(f"line {3 + k}: x = {x} is outside -10^9..10^9")
