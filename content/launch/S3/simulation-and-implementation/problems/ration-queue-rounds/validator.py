import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2 or not all(POS.fullmatch(x) for x in head):
    fail("line 1 is not 'n k'")
n, k = int(head[0]), int(head[1])
if not 1 <= n <= 80000:
    fail(f"n = {n} is outside 1..8*10^4")
if not 1 <= k <= 10**9:
    fail(f"k = {k} is outside 1..10^9")
a = lines[1].split(" ")
if len(a) != n or not all(POS.fullmatch(x) for x in a):
    fail(f"line 2 must have {n} positive needs")
for x in a:
    if int(x) > 10**9:
        fail(f"need {x} is above 10^9")
