import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
lines = sys.stdin.read().split("\n")
while lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
for ln in lines:
    if ln != ln.strip() or "  " in ln:
        fail(f"extra spaces in line {ln[:40]!r}")
    for tok in ln.split():
        if not INT.match(tok):
            fail(f"token {tok!r} is not a non-negative integer")
first = lines[0].split()
if len(first) != 1:
    fail("the first line must hold only t")
t = int(first[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total = 0
for k in range(t):
    head = lines[1 + 2 * k].split()
    if len(head) != 3:
        fail(f"case {k + 1}: the first line must be n L R")
    n, lo, hi = map(int, head)
    if not 1 <= n <= 200000:
        fail(f"case {k + 1}: n = {n} is outside 1..200000")
    if not 1 <= lo <= hi <= 4000000000:
        fail(f"case {k + 1}: L = {lo}, R = {hi} break 1 <= L <= R <= 4 * 10^9")
    a = lines[2 + 2 * k].split()
    if len(a) != n:
        fail(f"case {k + 1}: expected {n} prices, got {len(a)}")
    for v in a:
        if not 1 <= int(v) <= 2000000000:
            fail(f"case {k + 1}: price {v} is outside 1..2 * 10^9")
    total += n
if total > 200000:
    fail(f"the sum of n is {total} > 200000")
