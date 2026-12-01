import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 1000:
    fail(f"t = {t} is outside 1..1000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
total = 0
for k in range(1, t + 1):
    m = re.fullmatch(r"([A-Za-z]{1,5000}) ([A-Za-z])", lines[k])
    if not m:
        fail(f"line {k + 1}: expected a word of 1..5000 letters, one space, and one letter")
    total += len(m.group(1))
if total > 200000:
    fail(f"total length {total} is above 200000")
