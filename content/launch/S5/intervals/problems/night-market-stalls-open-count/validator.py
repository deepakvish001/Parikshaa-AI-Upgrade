import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected 'n q'")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 2 * 10**4:
    fail(f"n = {n} is outside 1..2 * 10^4")
if not 1 <= q <= 3 * 10**4:
    fail(f"q = {q} is outside 1..3 * 10^4")
if len(lines) != n + 2:
    fail(f"expected {n + 2} lines, got {len(lines)}")
for k in range(1, n + 1):
    p = lines[k].split()
    if len(p) != 2:
        fail(f"line {k + 1}: expected 'l r'")
    l, r = int(p[0]), int(p[1])
    if not 0 <= l < r <= 10**9:
        fail(f"line {k + 1}: need 0 <= l < r <= 10^9, got {l} {r}")
ps = lines[n + 1].split()
if len(ps) != q:
    fail(f"expected {q} moments, got {len(ps)}")
for x in ps:
    if not 0 <= int(x) <= 10**9:
        fail(f"moment {x} is outside 0..10^9")
