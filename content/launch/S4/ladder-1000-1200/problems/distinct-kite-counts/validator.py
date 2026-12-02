import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line must be t, a positive integer")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != t + 1:
    fail(f"expected {t} strings after t, got {len(lines) - 1}")
total = 0
for i in range(1, t + 1):
    s = lines[i]
    if not re.fullmatch(r"[a-z]+", s):
        fail(f"case {i}: {s[:20]!r} is not a non-empty string of letters a..z")
    if len(s) > 200000:
        fail(f"case {i}: length {len(s)} is more than 200000")
    total += len(s)
if total > 200000:
    fail(f"the total length {total} is more than 200000")
