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
    fail(f"expected exactly 2 lines, got {len(lines)}")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"n = {lines[0]!r} is not a positive whole number without leading zeros")
n = int(lines[0])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"expected {n} values separated by a single space, got {len(parts)}")
for k, p in enumerate(parts, 1):
    if not re.fullmatch(r"-?(0|[1-9][0-9]*)", p) or p == "-0":
        fail(f"value {k} = {p!r} is not a whole number")
    if not -10**9 <= int(p) <= 10**9:
        fail(f"value {k} = {p} is outside -10^9..10^9")
