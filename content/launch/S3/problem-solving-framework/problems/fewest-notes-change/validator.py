import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not INT.fullmatch(lines[0]):
    fail("line 1 is not 'q'")
q = int(lines[0])
if not 1 <= q <= 10000:
    fail(f"q = {q} is outside 1..10000")
if len(lines) != q + 1:
    fail(f"expected {q} amount lines, got {len(lines) - 1}")
for j in range(1, q + 1):
    if not INT.fullmatch(lines[j]):
        fail(f"line {j + 1}: {lines[j]!r} is not a positive integer")
    if not 1 <= int(lines[j]) <= 10**18:
        fail(f"line {j + 1}: {lines[j]} is outside 1..10^18")
