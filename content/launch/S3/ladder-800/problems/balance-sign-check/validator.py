import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
NAT = re.compile(r"0|[1-9]\d*")
INT = re.compile(r"-?(0|[1-9]\d*)")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not POS.fullmatch(lines[0]):
    fail("line 1 is not 't'")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total = 0
for k in range(t):
    head = lines[1 + 2 * k].split(" ")
    if len(head) != 3 or not POS.fullmatch(head[0]) or not POS.fullmatch(head[1]) or not NAT.fullmatch(head[2]):
        fail(f"notebook {k + 1}: {lines[1 + 2 * k]!r} is not 'n m r'")
    n, m, r = map(int, head)
    if not 1 <= n <= 200000:
        fail(f"notebook {k + 1}: n = {n} is outside 1..2*10^5")
    if not 1 <= m <= 10 ** 9:
        fail(f"notebook {k + 1}: m = {m} is outside 1..10^9")
    if not 0 <= r < m:
        fail(f"notebook {k + 1}: r = {r} is outside 0..m-1")
    total += n
    if total > 200000:
        fail(f"the sum of n passes 2*10^5 at notebook {k + 1}")
    parts = lines[2 + 2 * k].split(" ")
    if len(parts) != n:
        fail(f"notebook {k + 1}: expected {n} changes, got {len(parts)}")
    for p in parts:
        if not INT.fullmatch(p) or p == "-0":
            fail(f"notebook {k + 1}: {p!r} is not an integer")
        if not -10 ** 9 <= int(p) <= 10 ** 9:
            fail(f"notebook {k + 1}: {p} is outside -10^9..10^9")
