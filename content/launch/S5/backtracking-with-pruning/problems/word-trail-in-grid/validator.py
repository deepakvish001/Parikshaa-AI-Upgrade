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
m = re.fullmatch(r"([1-9]) ([1-9]) ([1-9][0-9]?)", lines[0])
if not m:
    fail("line 1: expected r c q")
r, c, q = int(m.group(1)), int(m.group(2)), int(m.group(3))
if not (1 <= r <= 6 and 1 <= c <= 6):
    fail(f"grid {r} x {c} is outside 1..6")
if not 1 <= q <= 50:
    fail(f"q = {q} is outside 1..50")
if len(lines) != 1 + r + q:
    fail(f"expected {1 + r + q} lines, got {len(lines)}")
for i in range(r):
    if not re.fullmatch(r"[a-z]{%d}" % c, lines[1 + i]):
        fail(f"grid row {i + 1}: expected {c} lowercase letters")
for t in range(q):
    if not re.fullmatch(r"[a-z]{1,10}", lines[1 + r + t]):
        fail(f"word {t + 1}: expected 1 to 10 lowercase letters")
