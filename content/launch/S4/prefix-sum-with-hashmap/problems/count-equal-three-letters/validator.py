import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) != 2:
    fail(f"expected 2 tokens (n and the string), got {len(data)}")
if not re.match(r"(0|[1-9][0-9]*)$", data[0]):
    fail(f"n = {data[0]!r} is not an integer")
n = int(data[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
s = data[1]
if len(s) != n:
    fail(f"the string has {len(s)} letters, expected {n}")
if not re.match(r"[abc]+$", s):
    fail("the string may only hold the letters a, b and c")
