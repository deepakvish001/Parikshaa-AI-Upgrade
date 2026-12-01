import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
lines = sys.stdin.read().split("\n")
if len(lines) < 2:
    fail("expected 2 lines")
head = lines[0].split()
if len(head) != 2 or not all(INT.match(t) for t in head):
    fail("line 1 must be 2 integers n k")
n, k = int(head[0]), int(head[1])
if not 1 <= n <= 500000:
    fail(f"n = {n} is outside 1..500000")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..n")
s = lines[1].strip()
if len(s) != n:
    fail(f"the lamp string has length {len(s)}, expected {n}")
if not re.fullmatch(r"[01]+", s):
    fail("the lamp string may hold only 0 and 1")
if any(l.strip() for l in lines[2:]):
    fail("extra data after line 2")
