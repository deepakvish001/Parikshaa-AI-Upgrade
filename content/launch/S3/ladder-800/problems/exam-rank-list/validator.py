import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
NAT = re.compile(r"0|[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not POS.fullmatch(lines[0]):
    fail("line 1 is not 't'")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10^4")
i = 1
total = 0
for k in range(t):
    if i >= len(lines) or not POS.fullmatch(lines[i]):
        fail(f"list {k + 1}: missing or bad 'n'")
    n = int(lines[i])
    i += 1
    if not 1 <= n <= 200000:
        fail(f"list {k + 1}: n = {n} is outside 1..2*10^5")
    total += n
    if total > 200000:
        fail(f"the sum of n passes 2*10^5 at list {k + 1}")
    seen = set()
    for j in range(n):
        if i >= len(lines):
            fail(f"list {k + 1}: only {j} of {n} records")
        parts = lines[i].split(" ")
        i += 1
        if len(parts) != 3 or not POS.fullmatch(parts[0]) or not NAT.fullmatch(parts[1]) or not NAT.fullmatch(parts[2]):
            fail(f"list {k + 1}, record {j + 1}: {lines[i - 1]!r} is not 'roll x y'")
        r, x, y = map(int, parts)
        if not 1 <= r <= 10 ** 9:
            fail(f"list {k + 1}: roll {r} is outside 1..10^9")
        if not (0 <= x <= 100 and 0 <= y <= 100):
            fail(f"list {k + 1}: marks {x} {y} outside 0..100")
        if r in seen:
            fail(f"list {k + 1}: roll {r} appears twice")
        seen.add(r)
if i != len(lines):
    fail(f"expected {i} lines, got {len(lines)}")
