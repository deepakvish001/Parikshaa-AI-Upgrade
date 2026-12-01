import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"0|-?[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if not re.fullmatch(r"[1-9]\d*", lines[0]) or int(lines[0]) > 200000:
    fail(f"n: {lines[0]!r} is outside 1..200000")
n = int(lines[0])
t = lines[1].split(" ")
if len(t) != n:
    fail(f"expected {n} scores, got {len(t)}")
for j, v in enumerate(t):
    if not INT.fullmatch(v) or not -10**9 <= int(v) <= 10**9:
        fail(f"score {j + 1}: {v!r} is not an integer in -10^9..10^9")
