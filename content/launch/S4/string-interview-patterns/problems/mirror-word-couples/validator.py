import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
if not text.endswith("\n"):
    fail("the input must end with a newline")
lines = text.split("\n")[:-1]
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("line 1 must hold 1 positive integer n")
n = int(lines[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if len(lines) != n + 1:
    fail(f"expected {n} word lines after line 1, got {len(lines) - 1}")
total = 0
for i, w in enumerate(lines[1:], 2):
    if not re.fullmatch(r"[a-z]{0,200}", w):
        fail(f"line {i} must be 0 to 200 lowercase letters")
    total += len(w)
if total > 200000:
    fail(f"total length {total} is over 200000")
