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
    fail("line 1 must hold 2 integers n q")
n, q = map(int, head)
if not 1 <= n <= 199999 or n % 2 == 0:
    fail(f"n = {n} must be odd and in 1..199999")
if not 1 <= q <= 10000:
    fail(f"q = {q} is outside 1..10000")
if len(lines) != 2 + q:
    fail(f"expected {2 + q} lines, got {len(lines)}")
toks = lines[1].split()
if len(toks) != n or not all(INT.match(t) for t in toks):
    fail(f"line 2 must hold {n} integers")
for i, t in enumerate(toks):
    v = int(t)
    if not 0 <= v <= 10**9:
        fail(f"a[{i + 1}] = {v} is outside 0..10^9")
for j in range(q):
    t = lines[2 + j].split()
    if len(t) != 1 or not INT.match(t[0]):
        fail(f"budget line {j + 1} must hold 1 integer")
    k = int(t[0])
    if not 0 <= k <= 10**18:
        fail(f"k = {k} on budget line {j + 1} is outside 0..10^18")
