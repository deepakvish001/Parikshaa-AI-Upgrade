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
if not lines[0].isdigit():
    fail("line 1: expected n")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
pattern = re.compile(r"(\d\d):(\d\d) (\d\d):(\d\d)")
for k in range(1, n + 1):
    m = pattern.fullmatch(lines[k])
    if not m:
        fail(f"line {k + 1}: expected 'HH:MM HH:MM'")
    ah, am, dh, dm = map(int, m.groups())
    if ah > 23 or dh > 23 or am > 59 or dm > 59:
        fail(f"line {k + 1}: not a time of the day")
    if dh * 60 + dm <= ah * 60 + am:
        fail(f"line {k + 1}: the departure must be after the arrival")
