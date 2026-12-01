import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
ROW = re.compile(r"[1-9]+")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not POS.fullmatch(lines[0]):
    fail("line 1 is not 't'")
t = int(lines[0])
if not 1 <= t <= 1000:
    fail(f"t = {t} is outside 1..1000")
at = 1
total = 0
for k in range(t):
    if at >= len(lines):
        fail(f"garden {k + 1}: the input ends early")
    head = lines[at].split(" ")
    if len(head) != 2 or not all(POS.fullmatch(x) for x in head):
        fail(f"garden {k + 1}: {lines[at]!r} is not 'n m'")
    n, m = int(head[0]), int(head[1])
    if not (1 <= n <= 100 and 1 <= m <= 100):
        fail(f"garden {k + 1}: n = {n}, m = {m} must be in 1..100")
    total += n * m
    if total > 200000:
        fail(f"the sum of n * m passes 2*10^5 at garden {k + 1}")
    if at + n > len(lines) - 1:
        fail(f"garden {k + 1}: expected {n} rows")
    for r in range(n):
        row = lines[at + 1 + r]
        if len(row) != m or not ROW.fullmatch(row):
            fail(f"garden {k + 1}, row {r + 1}: expected {m} digits from 1 to 9, got {row[:30]!r}")
    at += 1 + n
if at != len(lines):
    fail(f"expected {at} lines, got {len(lines)}")
