import re
import sys

PATTERN = re.compile(r"^[0-9]{1,9}(\.[0-9]{1,9})*$")


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 5000:
    fail(f"t = {t} is outside 1..5000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    parts = lines[k].split(" ")
    if len(parts) != 2:
        fail(f"line {k + 1}: expected two versions with one space")
    for v in parts:
        if not 1 <= len(v) <= 60:
            fail(f"line {k + 1}: length {len(v)} is outside 1..60")
        if not PATTERN.match(v):
            fail(f"line {k + 1}: {v!r} is not parts of 1 to 9 digits joined by single dots")
