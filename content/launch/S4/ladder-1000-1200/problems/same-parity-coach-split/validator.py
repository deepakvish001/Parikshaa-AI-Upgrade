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
    parts = lines[1 + c].split(" ")
    if len(parts) != 2 or not all(POS.fullmatch(p) for p in parts):
        fail(f"trip {c + 1}: {lines[1 + c]!r} is not 2 positive integers")
    n, k = int(parts[0]), int(parts[1])
    if n > 10**9:
        fail(f"trip {c + 1}: n = {n} is over 10^9")
    if k > 100:
        fail(f"trip {c + 1}: k = {k} is over 100")
