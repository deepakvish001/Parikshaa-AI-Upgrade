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
if not 1 <= t <= 30000:
    fail(f"t = {t} is outside 1..30000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    s = lines[k]
    if not re.fullmatch(r"-?(0|[1-9][0-9]*)", s) or s == "-0":
        fail(f"line {k + 1}: not a plain integer: {s!r}")
    if abs(int(s)) > 10**18:
        fail(f"line {k + 1}: {s} is outside -10^18..10^18")
