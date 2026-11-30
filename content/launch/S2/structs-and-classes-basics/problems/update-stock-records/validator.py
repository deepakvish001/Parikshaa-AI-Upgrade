import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
n = int(lines[0])
if not 1 <= n <= 1000:
    fail(f"n = {n} is outside 1..1000")
if len(lines) < n + 2:
    fail("input ends too early")
codes = set()
for k in range(1, n + 1):
    parts = lines[k].split(" ")
    if len(parts) != 2:
        fail(f"line {k + 1}: expected a code and a quantity")
    if not re.fullmatch(r"[A-Z0-9]{1,10}", parts[0]):
        fail(f"line {k + 1}: code {parts[0]!r} must be 1..10 capital letters or digits")
    if parts[0] in codes:
        fail(f"line {k + 1}: code {parts[0]} appears twice")
    codes.add(parts[0])
    if not re.fullmatch(r"\d+", parts[1]):
        fail(f"line {k + 1}: quantity must be a non-negative integer")
    if not 0 <= int(parts[1]) <= 100000:
        fail(f"line {k + 1}: quantity is outside 0..100000")
m = int(lines[n + 1])
if not 0 <= m <= 2000:
    fail(f"m = {m} is outside 0..2000")
if len(lines) != n + 2 + m:
    fail(f"expected {n + 2 + m} lines, got {len(lines)}")
for k in range(n + 2, n + 2 + m):
    parts = lines[k].split(" ")
    if len(parts) != 2:
        fail(f"line {k + 1}: expected a code and a change")
    if parts[0] not in codes:
        fail(f"line {k + 1}: code {parts[0]!r} is not in the stock list")
    if not re.fullmatch(r"-?\d+", parts[1]):
        fail(f"line {k + 1}: change must be an integer")
    if not -100000 <= int(parts[1]) <= 100000:
        fail(f"line {k + 1}: change is outside -100000..100000")
