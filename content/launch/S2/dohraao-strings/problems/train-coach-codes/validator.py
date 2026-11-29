import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read()
if not data.endswith("\n"):
    fail("the input must end with a newline")
lines = data[:-1].split("\n")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line must be t")
t = int(lines[0])
if not 1 <= t <= 50000:
    fail(f"t = {t} is outside 1..50000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for i in range(1, t + 1):
    if not re.fullmatch(r"(S|B|A|H|GN)([1-9][0-9]?)?", lines[i]):
        fail(f"line {i + 1}: {lines[i]!r} is not a coach code")
