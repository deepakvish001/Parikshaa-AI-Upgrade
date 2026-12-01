import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
lines = sys.stdin.read().split("\n")
while lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split()
if len(head) != 3 or not all(INT.match(x) for x in head):
    fail("first line must be 3 integers n m t")
n, m, t = map(int, head)
if not 1 <= n <= 300:
    fail(f"n = {n} is outside 1..300")
if not 1 <= m <= 300:
    fail(f"m = {m} is outside 1..300")
if not 0 <= t <= 10:
    fail(f"t = {t} is outside 0..10")
if len(lines) != n + 1:
    fail(f"expected {n} rows, got {len(lines) - 1}")
ROW = re.compile(r"[01]+$")
for i in range(n):
    row = lines[1 + i]
    if len(row) != m or not ROW.match(row):
        fail(f"row {i + 1} must be exactly {m} characters 0 or 1")
