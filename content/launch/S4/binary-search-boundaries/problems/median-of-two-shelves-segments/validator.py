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
if len(lines) < 3:
    fail("expected at least 3 lines")
head = lines[0].split()
if len(head) != 3 or not all(INT.match(t) for t in head):
    fail("line 1 must hold 3 integers n m q")
n, m, q = map(int, head)
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= m <= 100000:
    fail(f"m = {m} is outside 1..100000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != 3 + q:
    fail(f"expected {3 + q} lines, got {len(lines)}")
for name, line, cnt in (("A", lines[1], n), ("B", lines[2], m)):
    toks = line.split()
    if len(toks) != cnt or not all(INT.match(t) for t in toks):
        fail(f"shelf {name} must hold {cnt} integers")
    vals = [int(t) for t in toks]
    for i, v in enumerate(vals):
        if not 1 <= v <= 10**9:
            fail(f"{name}[{i + 1}] = {v} is outside 1..10^9")
        if i > 0 and vals[i - 1] > v:
            fail(f"shelf {name} is not sorted at position {i + 1}")
for t in range(q):
    toks = lines[3 + t].split()
    if len(toks) != 4 or not all(INT.match(x) for x in toks):
        fail(f"query {t + 1} must hold 4 integers")
    l1, r1, l2, r2 = map(int, toks)
    if not (1 <= l1 <= n + 1 and l1 - 1 <= r1 <= n):
        fail(f"query {t + 1}: bad stretch of A: {l1} {r1}")
    if not (1 <= l2 <= m + 1 and l2 - 1 <= r2 <= m):
        fail(f"query {t + 1}: bad stretch of B: {l2} {r2}")
    if (r1 - l1 + 1) + (r2 - l2 + 1) < 1:
        fail(f"query {t + 1}: both stretches are empty")
