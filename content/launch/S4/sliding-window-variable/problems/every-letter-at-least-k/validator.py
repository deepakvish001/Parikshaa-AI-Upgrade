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
first = lines[0].split(" ")
if len(first) != 2 or not all(re.fullmatch(r"[1-9][0-9]*", t) for t in first):
    fail("line 1 must hold 2 positive integers n and k")
n, k = int(first[0]), int(first[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= k <= 100000:
    fail(f"k = {k} is outside 1..100000")
s = lines[1]
if not re.fullmatch(r"[a-z]+", s):
    fail("line 2 must be lowercase letters a-z only")
if len(s) != n:
    fail(f"the string has {len(s)} letters, expected {n}")
