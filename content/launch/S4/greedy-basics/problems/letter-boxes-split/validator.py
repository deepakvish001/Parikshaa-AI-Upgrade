import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if len(lines) < 2:
    fail("expected 2 lines")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"first line {lines[0][:20]!r} is not a positive integer")
n = int(lines[0])
if not 1 <= n <= 500000:
    fail(f"n = {n} is outside 1..500000")
s = lines[1]
if not re.fullmatch(r"[a-z]+", s):
    fail("second line must be lowercase letters a-z only")
if len(s) != n:
    fail(f"the string has {len(s)} letters, but n = {n}")
if any(l.strip() for l in lines[2:]):
    fail("extra text after the string")
