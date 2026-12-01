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
    fail(f"expected exactly 2 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2:
    fail(f"line 1 must have 2 numbers (L and n), got {len(head)}")
if not re.fullmatch(r"0|[1-9][0-9]*", head[0]):
    fail(f"L = {head[0]!r} is not a whole number without leading zeros")
if not re.fullmatch(r"[1-9][0-9]*", head[1]):
    fail(f"n = {head[1]!r} is not a positive whole number without leading zeros")
L, n = int(head[0]), int(head[1])
if not 0 <= L <= 10 ** 15:
    fail(f"L = {L} is outside 0..10^15")
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"expected {n} sizes separated by single spaces, got {len(parts)}")
for p in parts:
    if not re.fullmatch(r"[1-9][0-9]*", p):
        fail(f"{p!r} is not a positive whole number without leading zeros")
    v = int(p)
    if not 1 <= v <= 1000000000:
        fail(f"size {v} is outside 1..10^9")
