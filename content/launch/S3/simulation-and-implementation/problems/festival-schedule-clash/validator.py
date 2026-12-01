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
head = lines[0].split()
if len(head) != 1 or not head[0].isdigit():
    fail("line 1: expected 1 integer n")
n = int(head[0])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if len(lines) != 1 + n:
    fail(f"expected {1 + n} lines, got {len(lines)}")
TIME = re.compile(r"^([01][0-9]|2[0-3]):[0-5][0-9]$")
for i in range(1, n + 1):
    parts = lines[i].split()
    if len(parts) != 3:
        fail(f"line {i + 1}: expected 3 fields, got {len(parts)}")
    if not parts[0].isdigit() or not 1 <= int(parts[0]) <= 1000:
        fail(f"line {i + 1}: hall {parts[0]} is not an integer in 1..1000")
    for t in parts[1:]:
        if not TIME.match(t):
            fail(f"line {i + 1}: {t} is not a time HH:MM between 00:00 and 23:59")
