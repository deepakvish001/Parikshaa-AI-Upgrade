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
head = lines[0].split(" ")
if len(head) != 3 or not all(re.fullmatch(r"0|[1-9][0-9]*", t) for t in head):
    fail(f"first line {lines[0]!r} is not 3 non-negative integers")
n, k, t = int(head[0]), int(head[1]), int(head[2])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..n")
if not 0 <= t <= 10**9:
    fail(f"T = {t} is outside 0..10^9")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"expected {n} readings on line 2, got {len(parts)}")
for i, x in enumerate(parts):
    if not re.fullmatch(r"0|[1-9][0-9]*", x):
        fail(f"reading {i + 1}: {x!r} is not a non-negative integer")
    if int(x) > 10**9:
        fail(f"reading {i + 1}: {x} is above 10^9")
