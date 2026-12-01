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
    fail(f"expected 3 numbers separated by single spaces, got {len(parts)} parts")
for p in parts:
    if not re.fullmatch(r"[1-9][0-9]*", p):
        fail(f"{p!r} is not a positive whole number without leading zeros")
P, r, t = (int(x) for x in parts)
if not 1 <= P <= 1000000000:
    fail(f"P = {P} is outside 1..1000000000")
if not 1 <= r <= 20:
    fail(f"r = {r} is outside 1..20")
if not 1 <= t <= 30:
    fail(f"t = {t} is outside 1..30")
