import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) != 2:
    fail(f"expected 2 tokens (n and the chair string), got {len(data)}")
if not re.fullmatch(r"[1-9][0-9]*", data[0]):
    fail(f"n = {data[0]!r} is not a positive integer")
n = int(data[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
s = data[1]
if len(s) != n:
    fail(f"the chair string has length {len(s)}, expected {n}")
if not re.fullmatch(r"[01]+", s):
    fail("the chair string may hold only the characters 0 and 1")
