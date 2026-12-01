import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"0|-?[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split(" ")
if len(head) != 2 or not all(INT.fullmatch(t) for t in head):
    fail(f"line 1: {lines[0]!r} is not 'n m'")
n, m = int(head[0]), int(head[1])
if not 1 <= n <= 40000:
    fail(f"n = {n} is outside 1..40000")
if not 1 <= m <= 10**9:
    fail(f"m = {m} is outside 1..10^9")
if len(lines) != n + 1:
    fail(f"expected {n} move lines, got {len(lines) - 1}")
for j in range(1, n + 1):
    if not INT.fullmatch(lines[j]) or not -10**18 <= int(lines[j]) <= 10**18:
        fail(f"line {j + 1}: {lines[j]!r} is not an integer in -10^18..10^18")
