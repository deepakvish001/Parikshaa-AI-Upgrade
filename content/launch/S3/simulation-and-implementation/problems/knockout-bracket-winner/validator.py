import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if not re.fullmatch(r"0|[1-9]\d*", lines[0]):
    fail(f"line 1: {lines[0]!r} is not 'k'")
k = int(lines[0])
if not 0 <= k <= 16:
    fail(f"k = {k} is outside 0..16")
n = 1 << k
t = lines[1].split(" ")
if len(t) != n:
    fail(f"expected {n} strengths, got {len(t)}")
for j, x in enumerate(t, 1):
    if not re.fullmatch(r"[1-9]\d*", x):
        fail(f"strength {j}: {x!r} is not a positive integer")
    if not 1 <= int(x) <= 10**9:
        fail(f"strength {j}: {x} is outside 1..10^9")
