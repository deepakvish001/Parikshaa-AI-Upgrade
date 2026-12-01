import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
first = lines[0].split(" ")
if len(first) != 1 or not INT.match(first[0]):
    fail("line 1 must be the single integer n")
n = int(first[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
vals = lines[1].split(" ")
if len(vals) != n:
    fail(f"line 2 must have {n} numbers separated by single spaces, got {len(vals)}")
for i, t in enumerate(vals):
    if not INT.match(t):
        fail(f"a[{i + 1}] = {t!r} is not an integer")
    v = int(t)
    if not 1 <= v <= 10**9:
        fail(f"a[{i + 1}] = {v} is outside 1..10^9")
