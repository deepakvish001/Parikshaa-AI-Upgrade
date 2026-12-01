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
if not lines:
    fail("empty input")
head = lines[0].split()
if len(head) != 2 or not all(INT.match(t) for t in head):
    fail("line 1 must hold 2 integers m q")
m, q = map(int, head)
if not 1 <= m <= 100000:
    fail(f"m = {m} is outside 1..100000")
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
if len(lines) != 2 + q:
    fail(f"expected {2 + q} lines, got {len(lines)}")
toks = lines[1].split()
if len(toks) != m or not all(INT.match(t) for t in toks):
    fail(f"line 2 must hold {m} integers")
for i, t in enumerate(toks):
    v = int(t)
    if not 1 <= v <= 10**9:
        fail(f"c[{i + 1}] = {v} is outside 1..10^9")
for j in range(q):
    toks = lines[2 + j].split()
    if len(toks) != 1 or not INT.match(toks[0]):
        fail(f"night {j + 1} must hold 1 integer")
    g = int(toks[0])
    if not 1 <= g <= 100000:
        fail(f"g = {g} on night {j + 1} is outside 1..100000")
