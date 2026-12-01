import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


NAT = re.compile(r"[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
h = lines[0].split(" ")
if len(h) != 3 or not all(NAT.fullmatch(x) for x in h):
    fail(f"line 1: {lines[0]!r} is not 'n m q'")
n, m, q = map(int, h)
if not (1 <= n <= 10**9 and 1 <= m <= 10**9):
    fail("n and m must be in 1..10^9")
if not 1 <= q <= 30000:
    fail(f"q = {q} is outside 1..30000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
for j in range(1, q + 1):
    p = lines[j].split(" ")
    if p[0] == "P" and len(p) == 3 and all(NAT.fullmatch(x) for x in p[1:]):
        if not (int(p[1]) <= n and int(p[2]) <= m):
            fail(f"line {j + 1}: the seat is outside the hall")
    elif p[0] == "S" and len(p) == 2 and NAT.fullmatch(p[1]):
        if int(p[1]) > n * m:
            fail(f"line {j + 1}: the number is more than n * m")
    else:
        fail(f"line {j + 1}: {lines[j]!r} is not 'P r c' or 'S k'")
