import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
lines = sys.stdin.read().split("\n")
while lines and lines[-1] == "":
    lines.pop()
if len(lines) != 4:
    fail(f"expected 4 lines, got {len(lines)}")
for ln in lines:
    if ln != ln.strip() or "  " in ln:
        fail(f"extra spaces in line {ln[:40]!r}")
    for tok in ln.split():
        if not INT.match(tok):
            fail(f"token {tok!r} is not a non-negative integer")
head = lines[0].split()
if len(head) != 3:
    fail("the first line must be n m p")
sizes = list(map(int, head))
for name, k in zip("nmp", sizes):
    if not 1 <= k <= 100000:
        fail(f"{name} = {k} is outside 1..100000")
for s, (k, ln) in enumerate(zip(sizes, lines[1:]), 1):
    vals = list(map(int, ln.split()))
    if len(vals) != k:
        fail(f"shop {s}: expected {k} prices, got {len(vals)}")
    for v in vals:
        if not 1 <= v <= 1000000000:
            fail(f"shop {s}: price {v} is outside 1..10^9")
    for x, y in zip(vals, vals[1:]):
        if x > y:
            fail(f"shop {s}: prices are not in non-decreasing order ({x} before {y})")
