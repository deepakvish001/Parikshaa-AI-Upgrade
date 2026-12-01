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
    fail("first line is not a positive integer n")
n = int(lines[0])
if not 1 <= n <= 500:
    fail(f"n = {n} is outside 1..500")
if len(lines) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} lines, got {len(lines)}")
for idx in range(1, 1 + 2 * n):
    row = lines[idx]
    if len(row) != n:
        fail(f"line {idx + 1} has {len(row)} characters, expected {n}")
    if not re.fullmatch(r"[a-z.]+", row):
        fail(f"line {idx + 1} has a character that is not a-z or '.'")
