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
if len(lines) != 1 + 3 * t:
    fail(f"expected {1 + 3 * t} lines for t = {t}, got {len(lines)}")
total = 0
for k in range(t):
    head = lines[1 + 3 * k]
    if not POS.fullmatch(head):
        fail(f"test {k + 1}: {head!r} is not 'n'")
    n = int(head)
    if not 1 <= n <= 50000:
        fail(f"test {k + 1}: n = {n} is outside 1..5*10^4")
    total += n
    if total > 50000:
        fail(f"the sum of n passes 5*10^4 at test {k + 1}")
    a = lines[2 + 3 * k].split(" ")
    c = lines[3 + 3 * k].split(" ")
    if len(a) != n or len(c) != n:
        fail(f"test {k + 1}: expected {n} prices and {n} stalls")
    for x in a:
        if not POS.fullmatch(x) or not 1 <= int(x) <= 2 * 10**9:
            fail(f"test {k + 1}: price {x!r} is outside 1..2*10^9")
    for x in c:
        if not POS.fullmatch(x) or not 1 <= int(x) <= n:
            fail(f"test {k + 1}: stall {x!r} is outside 1..n")
