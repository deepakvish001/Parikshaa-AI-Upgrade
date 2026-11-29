import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"T = {lines[0]!r} is not a positive whole number without leading zeros")
t = int(lines[0])
if not 1 <= t <= 100000:
    fail(f"T = {t} is outside 1..10^5")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines (T and then T numbers), got {len(lines)}")
for i in range(1, t + 1):
    s = lines[i]
    if not re.fullmatch(r"0|-?[1-9][0-9]*", s):
        fail(f"line {i + 1}: {s!r} is not a whole number without leading zeros or spaces")
    if not -10 ** 18 <= int(s) <= 10 ** 18:
        fail(f"line {i + 1}: {s} is outside -10^18..10^18")
