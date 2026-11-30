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
vals = []
for name, p in zip(["a", "t", "f"], parts):
    if not re.fullmatch(r"0|[1-9][0-9]*", p):
        fail(f"{name} = {p!r} is not a whole number without leading zeros")
    vals.append(int(p))
a, t, f = vals
if not 1 <= t <= 10**6:
    fail(f"t = {t} is outside 1..1000000")
if not 0 <= a <= t:
    fail(f"a = {a} is outside 0..t (t = {t})")
if f not in (0, 1):
    fail(f"f = {f} must be 0 or 1")
