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
row = 1
total = 0
for k in range(t):
    if row >= len(lines):
        fail(f"shipment {k + 1}: the input ended early")
    if not POS.fullmatch(lines[row]):
        fail(f"shipment {k + 1}: {lines[row]!r} is not 'n'")
    n = int(lines[row])
    row += 1
    if not 1 <= n <= 200000:
        fail(f"shipment {k + 1}: n = {n} is outside 1..2*10^5")
    total += n
    if total > 200000:
        fail(f"the sum of n passes 2*10^5 at shipment {k + 1}")
    if row + n > len(lines):
        fail(f"shipment {k + 1}: expected {n} bundle lines")
    for j in range(n):
        parts = lines[row + j].split(" ")
        if len(parts) != 2 or not all(POS.fullmatch(p) for p in parts):
            fail(f"shipment {k + 1}, bundle {j + 1}: expected 2 positive integers")
        c, a = int(parts[0]), int(parts[1])
        if not 1 <= c <= 100:
            fail(f"shipment {k + 1}, bundle {j + 1}: colour {c} is outside 1..100")
        if not 1 <= a <= 10 ** 9:
            fail(f"shipment {k + 1}, bundle {j + 1}: count {a} is outside 1..10^9")
    row += n
if row != len(lines):
    fail(f"expected {row} lines, got {len(lines)}")
