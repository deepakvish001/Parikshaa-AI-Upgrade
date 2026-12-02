import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]) or not 1 <= int(lines[0]) <= 10000:
    fail("t must be 1..10000")
t = int(lines[0])
if len(lines) != 1 + 2 * t:
    fail(f"expected {2 * t} lines after t, got {len(lines) - 1}")
total = 0
for c in range(t):
    if not re.fullmatch(r"[1-9][0-9]*", lines[1 + 2 * c]):
        fail(f"strip {c + 1}: bad n")
    n = int(lines[1 + 2 * c])
    if not 2 <= n <= 200000:
        fail(f"strip {c + 1}: n = {n} is outside 2..200000")
    total += n
    parts = lines[2 + 2 * c].split(" ")
    if len(parts) != n:
        fail(f"strip {c + 1}: expected {n} profits, got {len(parts)}")
    for x in parts:
        if not re.fullmatch(r"-?(0|[1-9][0-9]*)", x) or x == "-0" or abs(int(x)) > 10**9:
            fail(f"strip {c + 1}: bad profit {x!r}")
if total > 200000:
    fail("the sum of n is over 2 * 10^5")
