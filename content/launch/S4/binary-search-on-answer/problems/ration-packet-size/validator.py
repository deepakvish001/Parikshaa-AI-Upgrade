import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2 or not all(re.fullmatch(r"[1-9][0-9]*", x) for x in head):
    fail(f"first line {lines[0]!r} is not 2 positive integers")
n, t = int(head[0]), int(head[1])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if not 1 <= t <= 10**18:
    fail(f"t = {t} is outside 1..10^18")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"expected {n} amounts on line 2, got {len(parts)}")
for i, x in enumerate(parts):
    if not re.fullmatch(r"[1-9][0-9]*", x):
        fail(f"shop {i + 1}: {x!r} is not a positive integer")
    if int(x) > 10**12:
        fail(f"shop {i + 1}: {x} is above 10^12")
