import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
if not text.endswith("\n"):
    fail("input must end with a newline")
lines = text[:-1].split("\n")
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
parts = lines[0].split(" ")
if len(parts) != 5:
    fail(f"expected 5 marks separated by single spaces, got {len(parts)} parts")
for x in parts:
    if not re.fullmatch(r"0|[1-9][0-9]*", x):
        fail(f"{x!r} is not a whole number without leading zeros")
    if not 0 <= int(x) <= 100:
        fail(f"mark {x} is outside 0..100")
total = sum(int(x) for x in parts)
# The average total / 5 must not be a rounding tie at 2 decimals (a 5 in the third decimal with nothing after).
# Checked with whole numbers: total * 1000 / 5 is a whole number ending in 5. With a division by 5 this can
# never happen, but the check stays so the rule is written down.
if (total * 1000) % 5 == 0 and (total * 1000 // 5) % 10 == 5:
    fail(f"average {total / 5} is an exact rounding tie at 2 decimals")
