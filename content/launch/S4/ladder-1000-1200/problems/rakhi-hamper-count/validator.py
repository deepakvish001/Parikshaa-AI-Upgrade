import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2 or not re.fullmatch(r"[1-9][0-9]*", head[0]) or not re.fullmatch(r"0|[1-9][0-9]*", head[1]):
    fail(f"first line {lines[0]!r} is not n and k")
n, k = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 0 <= k <= 10**9:
    fail(f"k = {k} is outside 0..10^9")
for name, line, low in (("a", lines[1], 1), ("b", lines[2], 0)):
    parts = line.split(" ")
    if len(parts) != n:
        fail(f"expected {n} values of {name}, got {len(parts)}")
    for i, t in enumerate(parts):
        if not re.fullmatch(r"0|[1-9][0-9]*", t):
            fail(f"{name}[{i + 1}] = {t!r} is not a non-negative integer")
        if not low <= int(t) <= 10**9:
            fail(f"{name}[{i + 1}] = {t} is outside {low}..10^9")
