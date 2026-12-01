import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


raw = sys.stdin.read()
lines = raw.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
INT = re.compile(r"[1-9][0-9]*$")
if not INT.match(lines[0]):
    fail("the first line must be n")
n = int(lines[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
a = lines[1].split(" ")
if len(a) != n:
    fail(f"expected {n} values separated by single spaces, got {len(a)}")
for i, t in enumerate(a):
    if not INT.match(t):
        fail(f"value {i + 1} {t!r} is not a positive integer")
    if not 1 <= int(t) <= 2000000000:
        fail(f"value {i + 1} = {t} is outside 1..2000000000")
