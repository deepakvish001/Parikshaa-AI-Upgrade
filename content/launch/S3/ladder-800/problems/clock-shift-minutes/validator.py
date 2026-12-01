import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
LINE = re.compile(r"([0-9]{2}):([0-9]{2}) (-?(?:0|[1-9]\d*))")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not POS.fullmatch(lines[0]):
    fail("line 1 is not 't'")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + t:
    fail(f"expected {1 + t} lines, got {len(lines)}")
for k in range(t):
    m = LINE.fullmatch(lines[1 + k])
    if not m:
        fail(f"line {k + 2}: {lines[1 + k][:40]!r} is not 'HH:MM d'")
    hh, mm, d = int(m.group(1)), int(m.group(2)), m.group(3)
    if hh > 23 or mm > 59:
        fail(f"line {k + 2}: {m.group(1)}:{m.group(2)} is not a time on a 24-hour clock")
    if d == "-0":
        fail(f"line {k + 2}: -0 is not allowed")
    if abs(int(d)) > 10 ** 18:
        fail(f"line {k + 2}: |d| = {d} is more than 10^18")
