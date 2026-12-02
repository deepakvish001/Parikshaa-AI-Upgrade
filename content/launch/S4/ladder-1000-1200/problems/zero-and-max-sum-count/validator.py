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
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != 1 + t:
    fail(f"expected {1 + t} lines, got {len(lines)}")
for c in range(t):
    parts = lines[1 + c].split(" ")
    if len(parts) != 2 or not all(POS.fullmatch(p) for p in parts):
        fail(f"fair {c + 1}: {lines[1 + c]!r} is not 2 positive integers")
    n, k = int(parts[0]), int(parts[1])
    if n > 10**18 or k > 10**18:
        fail(f"fair {c + 1}: n = {n} or k = {k} is over 10^18")
