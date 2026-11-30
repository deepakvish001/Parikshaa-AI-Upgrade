import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
if not lines[0].isdigit():
    fail("line 1: t must be a plain integer")
t = int(lines[0])
if not 1 <= t <= 200:
    fail(f"t = {t} is outside 1..200")
if len(lines) != 2 * t + 1:
    fail(f"expected {2 * t + 1} lines, got {len(lines)}")
for s in range(t):
    head = lines[1 + 2 * s]
    if not head.isdigit():
        fail(f"line {2 + 2 * s}: expected one integer n")
    n = int(head)
    if not 1 <= n <= 1000:
        fail(f"line {2 + 2 * s}: n = {n} is outside 1..1000")
    parts = lines[2 + 2 * s].split(" ")
    if len(parts) != n:
        fail(f"line {3 + 2 * s}: expected {n} readings, got {len(parts)}")
    for p in parts:
        try:
            v = int(p)
        except ValueError:
            fail(f"line {3 + 2 * s}: {p!r} is not an integer")
        if str(v) != p or not -50 <= v <= 50:
            fail(f"line {3 + 2 * s}: {p} is outside -50..50")
