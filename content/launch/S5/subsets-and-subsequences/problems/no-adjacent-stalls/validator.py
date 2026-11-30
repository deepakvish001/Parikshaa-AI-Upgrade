import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected n and S")
n, s = int(head[0]), int(head[1])
if not 1 <= n <= 30:
    fail(f"n = {n} is outside 1..30")
if not 0 <= s <= 3 * 10**7:
    fail(f"S = {s} is outside 0..3*10^7")
vals = lines[1].split()
if len(vals) != n:
    fail(f"line 2: expected {n} values, got {len(vals)}")
for v in vals:
    if not 1 <= int(v) <= 10**6:
        fail(f"value {v} is outside 1..10^6")
