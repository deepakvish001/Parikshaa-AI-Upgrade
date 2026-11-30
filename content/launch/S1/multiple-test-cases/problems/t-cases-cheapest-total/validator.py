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
    fail(f"t = {lines[0]!r} is not a positive whole number without leading zeros")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines (t and then t cases), got {len(lines)}")
for i in range(1, t + 1):
    parts = lines[i].split(" ")
    if len(parts) != 3:
        fail(f"line {i + 1}: expected 3 numbers n a b separated by single spaces")
    for name, p in zip("nab", parts):
        if not re.fullmatch(r"[1-9][0-9]*", p):
            fail(f"line {i + 1}: {name} = {p!r} is not a positive whole number without leading zeros")
        if not 1 <= int(p) <= 10 ** 9:
            fail(f"line {i + 1}: {name} = {p} is outside 1..10^9")
