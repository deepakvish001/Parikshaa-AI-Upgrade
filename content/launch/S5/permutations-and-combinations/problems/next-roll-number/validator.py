import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("line 1: expected t")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total = 0
for c in range(t):
    head = lines[1 + 2 * c]
    if not re.fullmatch(r"[1-9][0-9]*", head):
        fail(f"case {c + 1}: expected n")
    n = int(head)
    total += n
    if total > 70000:
        fail("the sum of n is more than 70000")
    parts = lines[2 + 2 * c].split(" ")
    if len(parts) != n:
        fail(f"case {c + 1}: expected {n} values, got {len(parts)}")
    for p in parts:
        if not re.fullmatch(r"[1-9][0-9]*", p) or not 1 <= int(p) <= 10 ** 9:
            fail(f"case {c + 1}: value {p} is outside 1..10^9")
