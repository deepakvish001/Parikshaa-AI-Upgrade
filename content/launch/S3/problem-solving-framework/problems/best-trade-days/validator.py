import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if not INT.fullmatch(lines[0]):
    fail(f"line 1: {lines[0]!r} is not 'n'")
n = int(lines[0])
if not 1 <= n <= 80000:
    fail(f"n = {n} is outside 1..80000")
t = lines[1].split(" ")
if len(t) != n:
    fail(f"expected {n} prices, got {len(t)}")
for j, x in enumerate(t, 1):
    if not INT.fullmatch(x):
        fail(f"price {j}: {x!r} is not a positive integer")
    if not 1 <= int(x) <= 10**9:
        fail(f"price {j}: {x} is outside 1..10^9")
