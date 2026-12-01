import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not POS.fullmatch(lines[0]):
    fail("line 1 is not 't'")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + t:
    fail(f"expected {1 + t} lines, got {len(lines)}")
for k in range(t):
    parts = lines[1 + k].split(" ")
    if len(parts) != 3 or not all(POS.fullmatch(p) for p in parts):
        fail(f"question {k + 1}: {lines[1 + k]!r} is not 'w a b'")
    for name, p in zip("wab", parts):
        if not 1 <= int(p) <= 10 ** 9:
            fail(f"question {k + 1}: {name} = {p} is outside 1..10^9")
