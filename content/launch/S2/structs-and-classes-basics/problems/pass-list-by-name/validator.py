import re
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
    fail("line 1: expected n and p")
n, p = int(head[0]), int(head[1])
if not 1 <= n <= 20000:
    fail(f"n = {n} is outside 1..20000")
if not 0 <= p <= 100:
    fail(f"p = {p} is outside 0..100")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for k in range(1, n + 1):
    parts = lines[k].split(" ")
    if len(parts) != 2:
        fail(f"line {k + 1}: expected a name and marks")
    if not re.fullmatch(r"[A-Za-z]{1,20}", parts[0]):
        fail(f"line {k + 1}: name {parts[0]!r} must be 1..20 letters")
    if parts[0] == "NONE":
        fail(f"line {k + 1}: the name NONE is not allowed")
    if not re.fullmatch(r"-?\d+", parts[1]):
        fail(f"line {k + 1}: marks must be an integer")
    v = int(parts[1])
    if not 0 <= v <= 100:
        fail(f"line {k + 1}: marks {v} is outside 0..100")
