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
    fail("line 1 must be 'n q'")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != n + 2:
    fail(f"expected {n + 2} lines, got {len(lines)}")
for i in range(1, n + 1):
    p = lines[i].split()
    if len(p) != 2:
        fail(f"line {i + 1} must be 'l r'")
    l, r = int(p[0]), int(p[1])
    if not 1 <= l <= r <= 10 ** 9:
        fail(f"show {i}: need 1 <= l <= r <= 10^9, got {l} {r}")
t = lines[n + 1].split()
if len(t) != q:
    fail(f"expected {q} visitor times, got {len(t)}")
for v in t:
    if not 1 <= int(v) <= 10 ** 9:
        fail(f"time {v} is outside 1..10^9")
