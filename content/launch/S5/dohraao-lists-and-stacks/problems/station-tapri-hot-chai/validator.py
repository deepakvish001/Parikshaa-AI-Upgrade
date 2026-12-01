import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split(" ")
if len(head) != 2:
    fail("line 1: expected n and h")
n, h = int(head[0]), int(head[1])
if not 1 <= n <= 60000:
    fail(f"n = {n} is outside 1..60000")
if not 0 <= h <= 10**9:
    fail(f"h = {h} is outside 0..10^9")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
prev = -1
customers = 0
for i in range(1, n + 1):
    p = lines[i].split(" ")
    if len(p) != 2 or p[0] not in ("G", "C"):
        fail(f"line {i + 1}: bad event {lines[i]!r}")
    t = int(p[1])
    if not 0 <= t <= 10**9:
        fail(f"line {i + 1}: minute {t} is outside 0..10^9")
    if t < prev:
        fail(f"line {i + 1}: minutes go down")
    prev = t
    if p[0] == "C":
        customers += 1
if customers == 0:
    fail("no customer")
