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
for p in parts:
    if not re.fullmatch(r"0|[1-9][0-9]*", p):
        fail(f"{p!r} is not a whole number without leading zeros")
marks = [int(p) for p in parts]
for m in marks:
    if not 0 <= m <= 100:
        fail(f"mark {m} is outside 0..100")
# Rounding-tie rule: the exact answer is s / 3. With 3 decimals that is s * 1000 / 3.
# If that is a whole number ending in 5, the answer sits exactly half way between two
# 2-decimal values, and languages may round it differently. Reject such inputs.
s = sum(marks)
if (s * 1000) % 3 == 0 and (s * 1000 // 3) % 10 == 5:
    fail(f"the average {s}/3 is a rounding tie at the 3rd decimal")
