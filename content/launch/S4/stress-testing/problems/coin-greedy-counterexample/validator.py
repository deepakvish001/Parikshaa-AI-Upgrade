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
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"first line {lines[0]!r} is not a positive integer")
m = int(lines[0])
if not 1 <= m <= 10:
    fail(f"m = {m} is outside 1..10")
parts = lines[1].split(" ")
if len(parts) != m:
    fail(f"expected {m} token values on line 2, got {len(parts)}")
c = []
for i, t in enumerate(parts):
    if not re.fullmatch(r"[1-9][0-9]*", t):
        fail(f"value {i + 1}: {t!r} is not a positive integer")
    c.append(int(t))
if c[0] != 1:
    fail("the first token value must be 1")
for i in range(1, m):
    if c[i] <= c[i - 1]:
        fail(f"values must be strictly increasing, but value {i + 1} is {c[i]} after {c[i - 1]}")
if c[-1] > 1000:
    fail(f"the largest value {c[-1]} is more than 1000")
