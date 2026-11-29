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
    fail(f"expected exactly 1 line, got {len(lines)}")
parts = lines[0].split(" ")
if len(parts) != 3:
    fail(f"expected 3 numbers separated by a single space, got {len(parts)} parts")
limits = {"age": (1, 100), "d": (1, 7), "h": (9, 23)}
for name, p in zip(["age", "d", "h"], parts):
    if not re.fullmatch(r"[1-9][0-9]*", p):
        fail(f"{name} = {p!r} is not a positive whole number without leading zeros")
    lo, hi = limits[name]
    if not lo <= int(p) <= hi:
        fail(f"{name} = {p} is outside {lo}..{hi}")
