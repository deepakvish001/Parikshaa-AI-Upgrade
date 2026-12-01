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
if len(lines) < 5:
    fail("expected at least 5 lines")
head = lines[0].split()
if len(head) != 4 or not all(INT.match(t) for t in head):
    fail("line 1 must hold 4 integers n1 n2 n3 q")
n1, n2, n3, q = map(int, head)
ns = [n1, n2, n3]
for h, c in enumerate(ns):
    if not 1 <= c <= 100000:
        fail(f"n{h + 1} = {c} is outside 1..100000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != 4 + q:
    fail(f"expected {4 + q} lines, got {len(lines)}")
for h in range(3):
    toks = lines[1 + h].split()
    if len(toks) != ns[h] or not all(INT.match(t) for t in toks):
        fail(f"heat {h + 1} must hold {ns[h]} integers")
    vals = [int(t) for t in toks]
    for i, v in enumerate(vals):
        if not 1 <= v <= 10**9:
            fail(f"heat {h + 1}, time {i + 1} = {v} is outside 1..10^9")
        if i > 0 and vals[i - 1] > v:
            fail(f"heat {h + 1} is not sorted at position {i + 1}")
for t in range(q):
    toks = lines[4 + t].split()
    if len(toks) != 4 or not all(INT.match(x) for x in toks):
        fail(f"plan {t + 1} must hold 4 integers")
    p1, p2, p3, k = map(int, toks)
    for h, p in enumerate((p1, p2, p3)):
        if not 0 <= p <= ns[h]:
            fail(f"plan {t + 1}: p{h + 1} = {p} is outside 0..n{h + 1}")
    if not 1 <= k <= p1 + p2 + p3:
        fail(f"plan {t + 1}: k = {k} is outside 1..p1 + p2 + p3")
