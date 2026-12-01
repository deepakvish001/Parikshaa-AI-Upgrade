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
    fail("first line must be n")
n = int(lines[0])
if not 1 <= n <= 2000:
    fail(f"n = {n} is outside 1..2000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for k in range(1, n + 1):
    if not re.fullmatch(r"[a-z]{1,20}", lines[k]):
        fail(f"line {k + 1}: expected one word of 1..20 lowercase letters")
