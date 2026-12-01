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
if len(parts) != 2:
    fail(f"expected 2 numbers separated by 1 space, got {lines[0]!r}")
for name, p in zip(["r", "c"], parts):
    if not re.fullmatch(r"[1-9][0-9]*", p):
        fail(f"{name} = {p!r} is not a positive whole number without leading zeros")
    v = int(p)
    if not 1 <= v <= 100:
        fail(f"{name} = {v} is outside 1..100")
