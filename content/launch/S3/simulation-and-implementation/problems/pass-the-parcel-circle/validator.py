import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"0|-?[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if not re.fullmatch(r"[1-9]\d*", lines[0]):
    fail(f"line 1: {lines[0]!r} is not 'n'")
n = int(lines[0])
if not 2 <= n <= 5000:
    fail(f"n = {n} is outside 2..5000")
t = lines[1].split(" ")
if len(t) != n - 1:
    fail(f"expected {n - 1} steps, got {len(t)}")
for j, x in enumerate(t, 1):
    if not INT.fullmatch(x):
        fail(f"step {j}: {x!r} is not an integer")
    if not -2147483647 <= int(x) <= 2147483647:
        fail(f"step {j}: {x} is outside -2147483647..2147483647")
