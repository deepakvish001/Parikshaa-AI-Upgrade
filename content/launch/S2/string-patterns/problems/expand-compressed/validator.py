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
t = int(lines[0])
if not 1 <= t <= 300:
    fail(f"t = {t} is outside 1..300")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    s = lines[k]
    if not re.fullmatch(r"(?:[a-z][1-9][0-9]?)+", s):
        fail(f"line {k + 1}: must be pairs of a small letter and a number 1..99 with no leading zero")
    total = sum(int(x) for x in re.findall(r"[0-9]+", s))
    if total > 2000:
        fail(f"line {k + 1}: expanded length {total} > 2000")
