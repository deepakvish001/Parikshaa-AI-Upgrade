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
    fail("first line is not a positive integer q")
q = int(lines[0])
if not 1 <= q <= 10000:
    fail(f"q = {q} is outside 1..10000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
for i in range(1, q + 1):
    parts = lines[i].split(" ")
    if len(parts) != 2 or not all(re.fullmatch(r"[1-9][0-9]*", t) for t in parts):
        fail(f"line {i + 1}: {lines[i]!r} is not 2 positive integers")
    l, r = int(parts[0]), int(parts[1])
    if not 1 <= l <= r <= 10**18:
        fail(f"line {i + 1}: need 1 <= l <= r <= 10^18, got {l} {r}")
