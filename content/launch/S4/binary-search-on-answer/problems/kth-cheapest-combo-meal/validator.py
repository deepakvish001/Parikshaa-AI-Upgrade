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
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 3 or not all(INT.match(t) for t in head):
    fail("line 1 must hold 3 integers n m k")
n, m, k = map(int, head)
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= m <= 100000:
    fail(f"m = {m} is outside 1..100000")
if not 1 <= k <= n * m:
    fail(f"k = {k} is outside 1..n*m = {n * m}")
for name, line, cnt in (("p", lines[1], n), ("d", lines[2], m)):
    toks = line.split()
    if len(toks) != cnt or not all(INT.match(t) for t in toks):
        fail(f"the {name} line must hold {cnt} integers")
    for i, t in enumerate(toks):
        v = int(t)
        if not 1 <= v <= 10**9:
            fail(f"{name}[{i + 1}] = {v} is outside 1..10^9")
