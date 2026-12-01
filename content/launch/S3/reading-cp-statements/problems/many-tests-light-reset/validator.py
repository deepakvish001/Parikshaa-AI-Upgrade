import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not POS.fullmatch(lines[0]):
    fail("line 1 is not 't'")
t = int(lines[0])
if not 1 <= t <= 100000:
    fail(f"t = {t} is outside 1..10^5")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total = 0
for k in range(t):
    head = lines[1 + 2 * k]
    if not POS.fullmatch(head):
        fail(f"bus {k + 1}: {head!r} is not 'n'")
    n = int(head)
    if not 1 <= n <= 200000:
        fail(f"bus {k + 1}: n = {n} is outside 1..2*10^5")
    total += n
    if total > 200000:
        fail(f"the sum of n passes 2*10^5 at bus {k + 1}")
    vals = lines[2 + 2 * k].split(" ")
    if len(vals) != n:
        fail(f"bus {k + 1}: expected {n} stop codes, got {len(vals)}")
    for j, x in enumerate(vals, 1):
        if not POS.fullmatch(x) or int(x) > 1000000:
            fail(f"bus {k + 1}, ticket {j}: {x!r} is not a stop code in 1..10^6")
