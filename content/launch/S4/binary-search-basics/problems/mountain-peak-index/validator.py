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
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"expected {n} heights on line 2, got {len(parts)}")
h = []
for i, t in enumerate(parts):
    if not re.fullmatch(r"0|[1-9][0-9]*", t):
        fail(f"height {i + 1}: {t!r} is not a non-negative integer")
    v = int(t)
    if v > 10**9:
        fail(f"height {i + 1}: {v} is above 10^9")
    h.append(v)
i = 0
while i + 1 < n and h[i] < h[i + 1]:
    i += 1
while i + 1 < n and h[i] > h[i + 1]:
    i += 1
if i != n - 1:
    fail(f"the heights do not strictly rise and then strictly fall (shape breaks at marker {i + 2})")
