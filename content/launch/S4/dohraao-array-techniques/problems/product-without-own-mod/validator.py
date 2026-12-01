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
if len(head) != 1 or not INT.match(head[0]):
    fail("line 1 must be 1 integer n")
n = int(head[0])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
vals = lines[1].split()
if len(vals) != n:
    fail(f"line 2 has {len(vals)} numbers, expected {n}")
for i, t in enumerate(vals):
    if not INT.match(t):
        fail(f"a[{i + 1}] = {t!r} is not a non-negative integer")
    if int(t) > 10**9:
        fail(f"a[{i + 1}] = {t} is over 10^9")
if any(l.strip() for l in lines[2:]):
    fail("extra data after line 2")
