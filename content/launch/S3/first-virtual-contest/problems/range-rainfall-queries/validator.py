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
if len(lines) < 2:
    fail("the input needs at least 2 lines")
head = lines[0].split(" ")
if len(head) != 2 or not all(POS.fullmatch(x) for x in head):
    fail("line 1 is not 'n q'")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 10**5:
    fail(f"n = {n} is outside 1..10^5")
if not 1 <= q <= 10**5:
    fail(f"q = {q} is outside 1..10^5")
if len(lines) != 2 + q:
    fail(f"expected {2 + q} lines, got {len(lines)}")
a = lines[1].split(" ")
if len(a) != n:
    fail(f"line 2 has {len(a)} numbers, expected n = {n}")
for i, x in enumerate(a, 1):
    if not NAT.fullmatch(x) or int(x) > 10**9:
        fail(f"reading {i} = {x!r} is not an integer in 0..10^9")
for j in range(q):
    p = lines[2 + j].split(" ")
    if len(p) != 2 or not all(POS.fullmatch(x) for x in p):
        fail(f"question {j + 1}: {lines[2 + j]!r} is not 'l r'")
    l, r = int(p[0]), int(p[1])
    if not 1 <= l <= r <= n:
        fail(f"question {j + 1}: need 1 <= l <= r <= n, got l = {l}, r = {r}")
