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
for k in range(t):
    head = lines[1 + 2 * k]
    if not POS.fullmatch(head):
        fail(f"test {k + 1}: {head!r} is not 'n'")
    n = int(head)
    if not 1 <= n <= 10**5:
        fail(f"test {k + 1}: n = {n} is outside 1..10^5")
    total += n
    if total > 10**5:
        fail(f"the sum of n passes 10^5 at test {k + 1}")
    a = lines[2 + 2 * k].split(" ")
    if len(a) != n:
        fail(f"test {k + 1}: expected {n} numbers, got {len(a)}")
    for x in a:
        if not POS.fullmatch(x) or not 1 <= int(x) <= 10**9:
            fail(f"test {k + 1}: member number {x!r} is outside 1..10^9")
