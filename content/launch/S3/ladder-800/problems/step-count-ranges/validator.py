import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


NUM = re.compile(r"0|[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 2:
    fail("the input needs the plan line and q")
plan = lines[0].split(" ")
if len(plan) != 7 or not all(NUM.fullmatch(x) for x in plan):
    fail(f"line 1 must have exactly 7 integers, got {lines[0]!r}")
for x in plan:
    if not 0 <= int(x) <= 10**5:
        fail(f"plan value {x} is outside 0..10^5")
if not NUM.fullmatch(lines[1]):
    fail("line 2 is not 'q'")
q = int(lines[1])
if not 1 <= q <= 2 * 10**4:
    fail(f"q = {q} is outside 1..2*10^4")
if len(lines) != 2 + q:
    fail(f"expected {2 + q} lines for q = {q}, got {len(lines)}")
for k in range(q):
    parts = lines[2 + k].split(" ")
    if len(parts) != 2 or not all(NUM.fullmatch(p) for p in parts):
        fail(f"question {k + 1}: {lines[2 + k]!r} is not 'l r'")
    l, r = int(parts[0]), int(parts[1])
    if not 1 <= l <= r <= 10**12:
        fail(f"question {k + 1}: need 1 <= l <= r <= 10^12, got {l} {r}")
