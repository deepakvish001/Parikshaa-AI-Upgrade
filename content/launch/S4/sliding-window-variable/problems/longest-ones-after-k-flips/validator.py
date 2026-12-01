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
if len(head) != 2 or not all(re.fullmatch(r"0|[1-9][0-9]*", t) for t in head):
    fail(f"first line {lines[0]!r} is not 2 non-negative integers")
n, k = int(head[0]), int(head[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 0 <= k <= n:
    fail(f"k = {k} is outside 0..n")
if not re.fullmatch(r"[01]+", lines[1]):
    fail("line 2 must be a string of 0s and 1s")
if len(lines[1]) != n:
    fail(f"the string has length {len(lines[1])}, expected {n}")
