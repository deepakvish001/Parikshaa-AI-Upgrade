import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("line 1: expected n")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..10^5")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for k in range(1, n + 1):
    m = re.fullmatch(r"(0|[1-9][0-9]?) (0|[1-9][0-9]?)", lines[k])
    if not m:
        fail(f"line {k + 1}: expected 's e'")
    s, e = int(m.group(1)), int(m.group(2))
    if not 0 <= s <= e <= 23:
        fail(f"line {k + 1}: need 0 <= s <= e <= 23, got {s} {e}")
