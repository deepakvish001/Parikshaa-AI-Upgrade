import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read()
if not data.endswith("\n"):
    fail("the input must end with a newline")
lines = data[:-1].split("\n")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line must be t")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
total = 0
for i in range(1, t + 1):
    w = lines[i]
    if not re.fullmatch(r"[A-Z]{1,100000}", w):
        fail(f"line {i + 1}: expected 1..100000 capital letters")
    total += len(w)
if total > 200000:
    fail(f"total length {total} is above 200000")
