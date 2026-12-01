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
for c in range(t):
    head = lines[1 + 2 * c].split(" ")
    if len(head) != 2 or not POS.fullmatch(head[0]) or not NAT.fullmatch(head[1]):
        fail(f"shop {c + 1}: {lines[1 + 2 * c]!r} is not 'n d'")
    n, d = int(head[0]), int(head[1])
    if not 1 <= n <= 200000:
        fail(f"shop {c + 1}: n = {n} is outside 1..2*10^5")
    if not 0 <= d <= 2 * 10**9:
        fail(f"shop {c + 1}: d = {d} is outside 0..2*10^9")
    total += n
    if total > 200000:
        fail(f"the sum of n passes 2*10^5 at shop {c + 1}")
    vals = lines[2 + 2 * c].split(" ")
    if len(vals) != n:
        fail(f"shop {c + 1}: expected {n} heights, got {len(vals)}")
    for v in vals:
        if not POS.fullmatch(v) or not 1 <= int(v) <= 2 * 10**9:
            fail(f"shop {c + 1}: height {v!r} is not an integer in 1..2*10^9")
