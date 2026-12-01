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
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2 or not all(POS.fullmatch(x) for x in head):
    fail("line 1 is not 'n q'")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 10**5:
    fail(f"n = {n} is outside 1..10^5")
if not 1 <= q <= 10**5:
    fail(f"q = {q} is outside 1..10^5")
p = lines[1].split(" ")
if len(p) != n:
    fail(f"line 2 has {len(p)} numbers, expected n = {n}")
for i, x in enumerate(p, 1):
    if not POS.fullmatch(x) or int(x) > 10**9:
        fail(f"price {i} = {x!r} is not an integer in 1..10^9")
b = lines[2].split(" ")
if len(b) != q:
    fail(f"line 3 has {len(b)} numbers, expected q = {q}")
for j, x in enumerate(b, 1):
    if not NAT.fullmatch(x) or int(x) > 10**15:
        fail(f"budget {j} = {x!r} is not an integer in 0..10^15")
