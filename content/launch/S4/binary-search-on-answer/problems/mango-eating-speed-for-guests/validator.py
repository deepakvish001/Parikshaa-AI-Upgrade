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
n, h = int(head[0]), int(head[1])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if not n <= h <= 10**9:
    fail(f"h = {h} is outside n..10^9")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"expected {n} crate sizes on line 2, got {len(parts)}")
for i, t in enumerate(parts):
    if not re.fullmatch(r"[1-9][0-9]*", t):
        fail(f"crate {i + 1}: {t!r} is not a positive integer")
    if int(t) > 10**9:
        fail(f"crate {i + 1}: {t} is above 10^9")
