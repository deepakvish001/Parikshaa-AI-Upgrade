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
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines for t = {t}, got {len(lines)}")
total = 0
for k in range(t):
    head = lines[1 + 2 * k].split(" ")
    if len(head) != 2 or not POS.fullmatch(head[0]) or not NAT.fullmatch(head[1]):
        fail(f"test {k + 1}: {lines[1 + 2 * k]!r} is not 'n B'")
    n, B = int(head[0]), int(head[1])
    if not 1 <= n <= 50000:
        fail(f"test {k + 1}: n = {n} is outside 1..5*10^4")
    if not 0 <= B <= 10**14:
        fail(f"test {k + 1}: B = {B} is outside 0..10^14")
    total += n
    if total > 50000:
        fail(f"the sum of n passes 5*10^4 at test {k + 1}")
    p = lines[2 + 2 * k].split(" ")
    if len(p) != n:
        fail(f"test {k + 1}: expected {n} prices, got {len(p)}")
    for x in p:
        if not POS.fullmatch(x) or not 1 <= int(x) <= 10**9:
            fail(f"test {k + 1}: price {x!r} is outside 1..10^9")
