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
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if not POS.fullmatch(lines[0]):
    fail(f"first line {lines[0]!r} is not a positive integer")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"expected {n} scores, got {len(parts)}")
for i, p in enumerate(parts):
    if not POS.fullmatch(p):
        fail(f"score {i + 1}: {p!r} is not a positive integer")
    if int(p) > 10**9:
        fail(f"score {i + 1} = {p} is over 10^9")
