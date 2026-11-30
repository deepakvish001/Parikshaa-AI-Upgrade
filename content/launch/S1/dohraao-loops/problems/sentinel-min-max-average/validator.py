import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 2:
    fail(f"expected at least 1 trip and then 1000001, got {len(lines)} lines")
for i, line in enumerate(lines):
    if not re.fullmatch(r"0|-?[1-9][0-9]*", line):
        fail(f"line {i + 1}: {line!r} is not one whole number without leading zeros")
if lines[-1] != "1000001":
    fail(f"the last line is {lines[-1]!r}, not the sentinel 1000001")
trips = [int(v) for v in lines[:-1]]
if not 1 <= len(trips) <= 100000:
    fail(f"{len(trips)} trips, outside 1..10^5")
for i, v in enumerate(trips):
    if not -1000000 <= v <= 1000000:
        fail(f"line {i + 1}: {v} is outside -10^6..10^6 (only the last line may be 1000001)")
s, c = sum(trips), len(trips)
a = abs(s)
# The exact average s / c must not be a rounding tie at 2 decimals (a 5 in the third decimal place and
# nothing after it, like 2.125). Checked with whole numbers: |s| * 1000 / c is a whole number ending in 5.
if (a * 1000) % c == 0 and (a * 1000 // c) % 10 == 5:
    fail(f"the average {s}/{c} is an exact rounding tie at 2 decimals")
# A negative average above -0.005 would print as -0.00 in some languages and 0.00 in others.
if s < 0 and a * 200 < c:
    fail(f"the average {s}/{c} is between -0.005 and 0")
