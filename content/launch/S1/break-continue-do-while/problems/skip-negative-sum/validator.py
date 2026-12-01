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
    fail(f"line 1: {lines[0]!r} is not a positive whole number")
n = int(lines[0])
if not 1 <= n <= 10 ** 5:
    fail(f"n = {n} is outside 1..100000")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"line 2 has {len(parts)} entries, expected n = {n}")
for p in parts:
    if not re.fullmatch(r"0|-?[1-9][0-9]*", p):
        fail(f"line 2: {p!r} is not a whole number (single spaces, no leading zeros)")
    x = int(p)
    if not -10 ** 9 <= x <= 10 ** 9:
        fail(f"entry {x} is outside -1000000000..1000000000")
