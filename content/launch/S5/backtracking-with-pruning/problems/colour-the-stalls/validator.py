import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
m = re.fullmatch(r"([1-9][0-9]?) ([1-9])", lines[0])
if not m:
    fail("line 1: expected n c")
n, c = int(m.group(1)), int(m.group(2))
if not 1 <= n <= 10:
    fail(f"n = {n} is outside 1..10")
if not 1 <= c <= 4:
    fail(f"c = {c} is outside 1..4")
colours = lines[1]
if not re.fullmatch(r"[A-Z]+", colours) or len(colours) != c or len(set(colours)) != c:
    fail(f"line 2: expected {c} different uppercase letters")
pattern = lines[2]
if len(pattern) != n:
    fail(f"line 3: expected {n} characters, got {len(pattern)}")
for ch in pattern:
    if ch != "?" and ch not in colours:
        fail(f"line 3: {ch!r} is neither '?' nor one of the colours")
