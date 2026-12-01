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
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"expected {n} changes on line 2, got {len(parts)}")
prev = None
for i, t in enumerate(parts):
    if not re.fullmatch(r"-?(0|[1-9][0-9]*)", t) or t == "-0":
        fail(f"change {i + 1}: {t!r} is not an integer")
    v = int(t)
    if not -10**9 <= v <= 10**9:
        fail(f"change {i + 1}: {v} is outside -10^9..10^9")
    if prev is not None and v < prev:
        fail(f"change {i + 1}: {v} is smaller than the change before it, the list is not sorted")
    prev = v
