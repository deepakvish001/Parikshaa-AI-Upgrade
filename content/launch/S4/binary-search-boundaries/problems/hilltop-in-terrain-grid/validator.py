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
if len(head) != 3 or not all(INT.match(t) for t in head):
    fail("line 1 must hold 3 integers n m q")
n, m, q = map(int, head)
if not (1 <= n and 1 <= m and n * m <= 100000):
    fail(f"n = {n}, m = {m}: need n, m >= 1 and n * m <= 100000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != 1 + n + q:
    fail(f"expected {1 + n + q} lines, got {len(lines)}")
seen = set()
for r in range(n):
    toks = lines[1 + r].split()
    if len(toks) != m or not all(INT.match(t) for t in toks):
        fail(f"row {r + 1} must hold {m} integers")
    for c, t in enumerate(toks):
        v = int(t)
        if not 1 <= v <= 10**9:
            fail(f"H[{r + 1}][{c + 1}] = {v} is outside 1..10^9")
        if v in seen:
            fail(f"height {v} appears twice")
        seen.add(v)
for i in range(q):
    toks = lines[1 + n + i].split()
    if len(toks) != 2 or not all(INT.match(t) for t in toks):
        fail(f"query {i + 1} must hold 2 integers")
    a, b = map(int, toks)
    if not 1 <= a <= b <= m:
        fail(f"query {i + 1}: need 1 <= c1 <= c2 <= m, got {a} {b}")
