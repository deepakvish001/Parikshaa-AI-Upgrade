import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9][0-9]*")
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not POS.fullmatch(lines[0]):
    fail("first line must be t")
t = int(lines[0])
if not 1 <= t <= 1000:
    fail(f"t = {t} is outside 1..1000")
if len(lines) != 1 + t:
    fail(f"expected {1 + t} lines, got {len(lines)}")
for c in range(t):
    s = lines[1 + c]
    if not POS.fullmatch(s):
        fail(f"festival {c + 1}: {s!r} is not a positive integer")
    if not 2 <= int(s) <= 10**9:
        fail(f"festival {c + 1}: n = {s} is outside 2..10^9")
