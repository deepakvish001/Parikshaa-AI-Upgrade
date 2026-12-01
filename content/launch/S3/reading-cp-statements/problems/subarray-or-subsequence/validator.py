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
if not 1 <= t <= 1000:
    fail(f"t = {t} is outside 1..1000")
if len(lines) != 1 + 3 * t:
    fail(f"expected {1 + 3 * t} lines for t = {t}, got {len(lines)}")
total = 0
for c in range(t):
    head = lines[1 + 3 * c].split(" ")
    if len(head) != 2 or not all(POS.fullmatch(x) for x in head):
        fail(f"test {c + 1}: {lines[1 + 3 * c]!r} is not 'n m'")
    n, m = int(head[0]), int(head[1])
    if not 1 <= m <= n <= 5000:
        fail(f"test {c + 1}: n = {n}, m = {m} break 1 <= m <= n <= 5000")
    total += n
    if total > 5000:
        fail(f"the sum of n passes 5000 at test {c + 1}")
    for name, line, cnt in (("a", lines[2 + 3 * c], n), ("b", lines[3 + 3 * c], m)):
        vals = line.split(" ")
        if len(vals) != cnt:
            fail(f"test {c + 1}: expected {cnt} codes in {name}, got {len(vals)}")
        for j, x in enumerate(vals, 1):
            if not POS.fullmatch(x) or int(x) > 10**9:
                fail(f"test {c + 1}: {name}[{j}] = {x!r} is not in 1..10^9")
