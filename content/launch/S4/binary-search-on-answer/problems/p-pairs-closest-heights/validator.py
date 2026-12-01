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
if len(head) != 2 or not all(INT.match(t) for t in head):
    fail("line 1 must hold 2 integers n p")
n, p = map(int, head)
if not 2 <= n <= 100000:
    fail(f"n = {n} is outside 2..100000")
if not 1 <= p <= n // 2:
    fail(f"p = {p} is outside 1..n // 2 = {n // 2}")
toks = lines[1].split()
if len(toks) != n or not all(INT.match(t) for t in toks):
    fail(f"line 2 must hold {n} integers")
for i, t in enumerate(toks):
    v = int(t)
    if not 1 <= v <= 10**9:
        fail(f"h[{i + 1}] = {v} is outside 1..10^9")
