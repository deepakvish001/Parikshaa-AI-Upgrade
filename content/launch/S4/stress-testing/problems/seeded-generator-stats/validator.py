import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected 1 line, got {len(lines)}")
parts = lines[0].split(" ")
if len(parts) != 6:
    fail(f"expected 6 integers, got {len(parts)}")
for t in parts:
    if not re.fullmatch(r"-?(0|[1-9][0-9]*)", t) or t == "-0":
        fail(f"{t!r} is not an integer")
n, A, C, x0, lo, hi = map(int, parts)
M = 2 ** 31 - 1
if not 1 <= n <= 10 ** 6:
    fail(f"n = {n} is outside 1..10^6")
for name, v in (("A", A), ("C", C), ("x0", x0)):
    if not 0 <= v < M:
        fail(f"{name} = {v} is outside 0..2^31 - 2")
if not -10 ** 9 <= lo <= hi <= 10 ** 9:
    fail(f"need -10^9 <= lo <= hi <= 10^9, got lo = {lo}, hi = {hi}")
