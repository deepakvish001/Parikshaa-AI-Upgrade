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
    fail(f"line 1 must be 'n t', got {lines[0]!r}")
n, t = int(head[0]), int(head[1])
if not 1 <= n <= 400000:
    fail(f"n = {n} is outside 1..400000")
if not 1 <= t <= 10**6:
    fail(f"t = {t} is outside 1..10^6")
a = lines[1].split(" ")
if len(a) != n:
    fail(f"expected {n} scores, got {len(a)}")
for i, x in enumerate(a):
    if not POS.fullmatch(x) or int(x) > 10**6:
        fail(f"score {i + 1} = {x!r} is outside 1..10^6")
