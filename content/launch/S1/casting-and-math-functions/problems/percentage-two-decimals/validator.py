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
    fail(f"expected 2 numbers separated by a single space, got {len(parts)} parts")
for p in parts:
    if not re.fullmatch(r"0|[1-9][0-9]*", p):
        fail(f"{p!r} is not a whole number without leading zeros")
o, t = int(parts[0]), int(parts[1])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if not 0 <= o <= t:
    fail(f"o = {o} is outside 0..t = 0..{t}")
# The exact answer o * 100 / t must not be a rounding tie at 2 decimals: a 5 in the third decimal place
# with nothing after it (like 1 32 -> 3.125). Checked with whole numbers: o * 100000 / t is a whole number
# ending in 5. Different languages may round such a value differently.
if (o * 100000) % t == 0 and (o * 100000 // t) % 10 == 5:
    fail(f"o * 100 / t = {o * 100000 // t / 1000} is an exact rounding tie at 2 decimals")
