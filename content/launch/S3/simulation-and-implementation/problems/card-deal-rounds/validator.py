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
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2 or not all(POS.fullmatch(x) for x in head):
    fail("line 1 is not 'n p'")
n, p = int(head[0]), int(head[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..2*10^5")
if not 1 <= p <= 200000:
    fail(f"p = {p} is outside 1..2*10^5")
cards = lines[1].split(" ")
if len(cards) != n or not all(NAT.fullmatch(x) for x in cards):
    fail(f"line 2 must have {n} cards")
for x in cards:
    if int(x) > 13:
        fail(f"card {x} is outside 0..13")
