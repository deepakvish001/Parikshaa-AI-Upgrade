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
        fail(f"test {c + 1}: the first line is not 'n'")
    n = int(head)
    total += n
    if total > 50000:
        fail("the sum of n over all tests is above 50000")
    vals = body.split(" ")
    if len(vals) != n:
        fail(f"test {c + 1}: expected {n} times, got {len(vals)}")
    for j, v in enumerate(vals, 1):
        if not POS.fullmatch(v) or int(v) > 10**9:
            fail(f"test {c + 1}, time {j}: {v!r} is not an integer in 1..10^9")
