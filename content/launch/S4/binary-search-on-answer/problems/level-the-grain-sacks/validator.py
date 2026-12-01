import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 1 or not INT.match(head[0]):
    fail("line 1 must hold 1 integer n")
n = int(head[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
toks = lines[1].split()
if len(toks) != n or not all(INT.match(t) for t in toks):
    fail(f"line 2 must hold {n} integers")
for i, t in enumerate(toks):
    v = int(t)
    if not 0 <= v <= 10**9:
        fail(f"a[{i + 1}] = {v} is outside 0..10^9")
