import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"0|-?[1-9]\d*")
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
    if n > 80000:
        fail(f"test {c + 1}: n = {n} is above 80000")
    total += n
    if total > 80000:
        fail("the sum of n over all tests is above 80000")
    vals = body.split(" ")
    if len(vals) != n:
        fail(f"test {c + 1}: expected {n} values, got {len(vals)}")
    for j, x in enumerate(vals, 1):
        if not INT.fullmatch(x):
            fail(f"test {c + 1}, value {j}: {x!r} is not an integer")
        if not -10**9 <= int(x) <= 10**9:
            fail(f"test {c + 1}, value {j}: {x} is outside -10^9..10^9")
