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
if not 1 <= n <= 2000:
    fail(f"n = {n} is outside 1..2000")
if len(lines) < n + 2:
    fail("input ends too early")
rolls = set()
for k in range(1, n + 1):
    parts = lines[k].split(" ")
    if len(parts) != 3:
        fail(f"line {k + 1}: expected a roll number, a name and marks")
    if not re.fullmatch(r"\d+", parts[0]) or not 1 <= int(parts[0]) <= 10**9:
        fail(f"line {k + 1}: roll number must be in 1..10^9")
    if int(parts[0]) in rolls:
        fail(f"line {k + 1}: roll number {parts[0]} appears twice")
    rolls.add(int(parts[0]))
    if not re.fullmatch(r"[A-Za-z]{1,20}", parts[1]):
        fail(f"line {k + 1}: name {parts[1]!r} must be 1..20 letters")
    if not re.fullmatch(r"\d+", parts[2]) or not 0 <= int(parts[2]) <= 100:
        fail(f"line {k + 1}: marks must be in 0..100")
q = int(lines[n + 1])
if not 1 <= q <= 2000:
    fail(f"q = {q} is outside 1..2000")
if len(lines) != n + 2 + q:
    fail(f"expected {n + 2 + q} lines, got {len(lines)}")
for k in range(n + 2, n + 2 + q):
    if not re.fullmatch(r"\d+", lines[k]) or not 1 <= int(lines[k]) <= 10**9:
        fail(f"line {k + 1}: a query must be one roll number in 1..10^9")
