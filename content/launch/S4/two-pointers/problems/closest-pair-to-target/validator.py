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
if len(head) != 2 or not all(re.fullmatch(r"[1-9][0-9]*", t) for t in head):
    fail(f"first line {lines[0]!r} is not 2 positive integers")
n, t = int(head[0]), int(head[1])
if not 2 <= n <= 200000:
    fail(f"n = {n} is outside 2..200000")
if not 1 <= t <= 2 * 10**9:
    fail(f"T = {t} is outside 1..2 * 10^9")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"expected {n} weights on line 2, got {len(parts)}")
prev = 0
for i, s in enumerate(parts):
    if not re.fullmatch(r"[1-9][0-9]*", s):
        fail(f"weight {i + 1}: {s!r} is not a positive integer")
    v = int(s)
    if v > 10**9:
        fail(f"weight {i + 1}: {v} is above 10^9")
    if v < prev:
        fail(f"weight {i + 1}: {v} is smaller than the weight before it, {prev}")
    prev = v
