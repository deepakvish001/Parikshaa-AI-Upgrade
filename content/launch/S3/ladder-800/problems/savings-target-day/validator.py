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
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + 3 * t:
    fail(f"expected {1 + 3 * t} lines, got {len(lines)}")
total = 0
for k in range(t):
    head = lines[1 + 3 * k].split(" ")
    if len(head) != 2 or not all(POS.fullmatch(x) for x in head):
        fail(f"test {k + 1}: {lines[1 + 3 * k]!r} is not 'n s'")
    n, s = int(head[0]), int(head[1])
    if not 1 <= n <= 100000:
        fail(f"test {k + 1}: n = {n} is outside 1..10^5")
    if not 1 <= s <= 10 ** 6:
        fail(f"test {k + 1}: s = {s} is outside 1..10^6")
    total += n
    if total > 100000:
        fail(f"the sum of n passes 10^5 at test {k + 1}")
    for who, line in (("a", lines[2 + 3 * k]), ("b", lines[3 + 3 * k])):
        parts = line.split(" ")
        if len(parts) != n:
            fail(f"test {k + 1}: expected {n} numbers for {who}, got {len(parts)}")
        for p in parts:
            if not POS.fullmatch(p) or not 1 <= int(p) <= 1000:
                fail(f"test {k + 1}: {who} value {p[:20]!r} is not an integer in 1..1000")
