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
n = int(lines[0])
if not 1 <= n <= 20000:
    fail(f"n = {n} is outside 1..20000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for k in range(1, n + 1):
    parts = lines[k].split(" ")
    if len(parts) != 2:
        fail(f"line {k + 1}: expected a name and a price")
    if not re.fullmatch(r"[A-Za-z]{1,20}", parts[0]):
        fail(f"line {k + 1}: name {parts[0]!r} must be 1..20 letters")
    if not re.fullmatch(r"-?\d+", parts[1]):
        fail(f"line {k + 1}: price must be an integer")
    v = int(parts[1])
    if not 1 <= v <= 1000000000:
        fail(f"line {k + 1}: price {v} is outside 1..10^9")
