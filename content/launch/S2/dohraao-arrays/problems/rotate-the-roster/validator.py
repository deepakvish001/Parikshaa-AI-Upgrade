import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("line 1: expected t")
t = int(lines[0])
if not 1 <= t <= 1000:
    fail(f"t = {t} is outside 1..1000")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total_n = 0
for case in range(t):
    head = lines[1 + 2 * case]
    m = re.fullmatch(r"([1-9][0-9]*) (0|[1-9][0-9]*) ([LR])", head)
    if not m:
        fail(f"line {2 + 2 * case}: expected 'n k d'")
    n, k = int(m.group(1)), int(m.group(2))
    if not 0 <= k <= 10**18:
        fail(f"line {2 + 2 * case}: k = {k} is outside 0..10^18")
    total_n += n
    if total_n > 50000:
        fail("the sum of n is above 50000")
    row = lines[2 + 2 * case]
    names = row.split(" ")
    if len(names) != n:
        fail(f"line {3 + 2 * case}: expected {n} names, got {len(names)}")
    for w in names:
        if not re.fullmatch(r"[A-Za-z]{1,10}", w):
            fail(f"line {3 + 2 * case}: bad name {w!r} (1 to 10 English letters)")
