import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = r"-?(0|[1-9][0-9]*)"
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2 or not re.fullmatch(r"[1-9][0-9]*", head[0]) or not re.fullmatch(INT, head[1]) or head[1] == "-0":
    fail(f"first line {lines[0]!r} is not n and k")
n, k = int(head[0]), int(head[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not -10**15 <= k <= 10**15:
    fail(f"k = {k} is outside -10^15..10^15")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"expected {n} changes on line 2, got {len(parts)}")
for i, t in enumerate(parts):
    if not re.fullmatch(INT, t) or t == "-0":
        fail(f"change {i + 1}: {t!r} is not an integer")
    if not -10**9 <= int(t) <= 10**9:
        fail(f"change {i + 1}: {t} is outside -10^9..10^9")
