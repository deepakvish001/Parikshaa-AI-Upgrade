import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read()
if not data.endswith("\n"):
    fail("the input must end with a newline")
lines = data[:-1].split("\n")
if len(lines) < 3:
    fail("expected the stock, t and at least one poster")
if not re.fullmatch(r"[a-z]{1,200000}", lines[0]):
    fail("the stock must be 1..200000 lowercase letters")
if not re.fullmatch(r"[1-9][0-9]*", lines[1]):
    fail("second line must be t")
t = int(lines[1])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != t + 2:
    fail(f"expected {t + 2} lines, got {len(lines)}")
total = 0
for i in range(2, t + 2):
    p = lines[i]
    if not 1 <= len(p) <= 200000:
        fail(f"line {i + 1}: poster length {len(p)} is outside 1..200000")
    if not re.fullmatch(r"[a-z]+( [a-z]+)*", p):
        fail(f"line {i + 1}: poster must be lowercase words with single spaces")
    total += len(p)
if total > 500000:
    fail(f"total poster length {total} is above 500000")
