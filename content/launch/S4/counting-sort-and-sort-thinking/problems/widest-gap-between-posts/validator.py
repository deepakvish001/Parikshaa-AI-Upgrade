import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"first line {lines[0]!r} is not a positive integer")
n = int(lines[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"expected {n} positions on line 2, got {len(parts)}")
for i, t in enumerate(parts):
    if not re.fullmatch(r"-?(0|[1-9][0-9]*)", t) or t == "-0":
        fail(f"position {i + 1}: {t!r} is not an integer")
    if not -10**9 <= int(t) <= 10**9:
        fail(f"position {i + 1}: {t} is outside -10^9..10^9")
