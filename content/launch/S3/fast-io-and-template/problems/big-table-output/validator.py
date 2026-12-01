import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
first = lines[0].split()
if len(first) != 2 or not all(POS.fullmatch(t) for t in first):
    fail(f"line 1 must be 2 positive integers n m, got {lines[0]!r}")
n, m = int(first[0]), int(first[1])
if n * m > 60000:
    fail(f"n * m = {n * m} is over 60000")
for what, line, count in (("size", lines[1], n), ("price", lines[2], m)):
    t = line.split()
    if len(t) != count:
        fail(f"expected {count} values of {what}, got {len(t)}")
    for k, x in enumerate(t):
        if not POS.fullmatch(x) or int(x) > 10**6:
            fail(f"{what} {k + 1}: {x!r} is outside 1..10^6")
