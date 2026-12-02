import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line must be a positive integer t")
t = int(lines[0])
if not 1 <= t <= 100000:
    fail(f"t = {t} is outside 1..100000")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total = 0
for c in range(t):
    head, body = lines[1 + 2 * c], lines[2 + 2 * c]
    if not re.fullmatch(r"[1-9][0-9]*", head):
        fail(f"case {c + 1}: {head!r} is not a positive integer n")
    n = int(head)
    total += n
    if total > 100000:
        fail("the sum of n is above 10^5")
    parts = body.split(" ")
    if len(parts) != n:
        fail(f"case {c + 1}: expected {n} numbers, got {len(parts)}")
    if not all(re.fullmatch(r"[1-9][0-9]*", x) for x in parts):
        fail(f"case {c + 1}: every p[i] must be a positive integer")
    if sorted(int(x) for x in parts) != list(range(1, n + 1)):
        fail(f"case {c + 1}: p is not a permutation of 1..{n}")
