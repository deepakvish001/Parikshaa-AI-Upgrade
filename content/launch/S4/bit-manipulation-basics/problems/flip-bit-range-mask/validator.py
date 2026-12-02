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
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
for k in range(1, q + 1):
    parts = lines[k].split(" ")
    if len(parts) != 3 or not all(re.fullmatch(r"0|[1-9][0-9]*", t) for t in parts):
        fail(f"line {k + 1}: expected 3 non-negative integers x l r")
    x, l, r = map(int, parts)
    if x > (1 << 63) - 1:
        fail(f"line {k + 1}: x = {x} is not below 2^63")
    if not 0 <= l <= r <= 62:
        fail(f"line {k + 1}: need 0 <= l <= r <= 62, got l = {l}, r = {r}")
