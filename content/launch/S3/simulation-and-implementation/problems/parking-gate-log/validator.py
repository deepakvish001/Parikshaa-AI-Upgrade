import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split(" ")
if len(head) != 2 or not all(POS.fullmatch(x) for x in head):
    fail("line 1 is not 'c q'")
c, q = int(head[0]), int(head[1])
if not 1 <= q <= 60000:
    fail(f"q = {q} is outside 1..6*10^4")
if not 1 <= c <= 60000:
    fail(f"c = {c} is outside 1..6*10^4")
if len(lines) != 1 + q:
    fail(f"expected {1 + q} lines, got {len(lines)}")
cars = 0
gone = set()
last = 0
for i in range(q):
    parts = lines[1 + i].split(" ")
    if parts[0] == "A" and len(parts) == 2 and POS.fullmatch(parts[1]):
        t = int(parts[1])
        cars += 1
    elif parts[0] == "L" and len(parts) == 3 and POS.fullmatch(parts[1]) and POS.fullmatch(parts[2]):
        x, t = int(parts[1]), int(parts[2])
        if x > cars:
            fail(f"line {i + 2}: car {x} has not arrived yet")
        if x in gone:
            fail(f"line {i + 2}: car {x} already left")
        gone.add(x)
    else:
        fail(f"line {i + 2}: {lines[1 + i]!r} is not 'A t' or 'L x t'")
    if not 1 <= t <= 10**9:
        fail(f"line {i + 2}: time {t} is outside 1..10^9")
    if t < last:
        fail(f"line {i + 2}: time goes down")
    last = t
if cars == 0:
    fail("no car arrives")
