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
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines for t = {t}, got {len(lines)}")
total = 0
for c in range(t):
    head, body = lines[1 + 2 * c], lines[2 + 2 * c]
    if not POS.fullmatch(head):
        fail(f"test {c + 1}: {head!r} is not 'n'")
    n = int(head)
    if not 1 <= n <= 200000:
        fail(f"test {c + 1}: n = {n} is outside 1..2*10^5")
    total += n
    if total > 200000:
        fail(f"the sum of n passes 2*10^5 at test {c + 1}")
    vals = body.split(" ")
    if len(vals) != n:
        fail(f"test {c + 1}: expected {n} numbers, got {len(vals)}")
    for j, x in enumerate(vals, 1):
        if not POS.fullmatch(x):
            fail(f"test {c + 1}, number {j}: {x!r} is not a positive integer")
        if int(x) > 10**7:
            fail(f"test {c + 1}, number {j}: {x} is above 10^7")
