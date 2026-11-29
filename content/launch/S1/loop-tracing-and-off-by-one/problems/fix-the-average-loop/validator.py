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
    fail(f"{lines[0]!r} is not a positive whole number without leading zeros")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"expected {n} marks separated by single spaces, got {len(parts)}")
total = 0
for p in parts:
    if not re.fullmatch(r"0|[1-9][0-9]*", p):
        fail(f"{p!r} is not a whole number without leading zeros")
    m = int(p)
    if not 0 <= m <= 100:
        fail(f"mark {m} is outside 0..100")
    total += m
# Rounding-tie rule, checked with whole numbers only: total * 1000 / n must not be a whole number
# ending in 5, or the 2-decimal answer would sit exactly half way between two values.
if (total * 1000) % n == 0 and (total * 1000 // n) % 10 == 5:
    fail(f"the average {total}/{n} is a rounding tie at the 3rd decimal")
