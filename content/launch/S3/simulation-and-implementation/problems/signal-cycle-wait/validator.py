import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


NAT = re.compile(r"0|[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 4 or not all(NAT.fullmatch(x) for x in head):
    fail("line 1 is not 'g y r q'")
g, y, r, q = map(int, head)
if not 1 <= g <= 10**9:
    fail(f"g = {g} is outside 1..10^9")
if not 0 <= y <= 10**9:
    fail(f"y = {y} is outside 0..10^9")
if not 0 <= r <= 10**9:
    fail(f"r = {r} is outside 0..10^9")
if not 1 <= q <= 40000:
    fail(f"q = {q} is outside 1..4*10^4")
ts = lines[1].split(" ")
if len(ts) != q or not all(NAT.fullmatch(x) for x in ts):
    fail(f"line 2 must have {q} times")
for x in ts:
    if int(x) > 10**18:
        fail(f"time {x} is above 10^18")
