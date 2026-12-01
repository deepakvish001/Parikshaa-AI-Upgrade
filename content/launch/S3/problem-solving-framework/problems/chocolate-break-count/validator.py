import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not INT.fullmatch(lines[0]):
    fail("line 1 is not 'q'")
q = int(lines[0])
if not 1 <= q <= 10000:
    fail(f"q = {q} is outside 1..10000")
pos = 1
total_pieces = 0
for b in range(1, q + 1):
    if pos >= len(lines) or not INT.fullmatch(lines[pos]):
        fail(f"box {b}: missing or bad 'k' line")
    k = int(lines[pos])
    pos += 1
    if k < 1:
        fail(f"box {b}: k = {k} is below 1")
    total_pieces += k
    if total_pieces > 40000:
        fail("more than 40000 pieces in all")
    squares = 0
    for j in range(k):
        if pos >= len(lines):
            fail(f"box {b}: only {j} of {k} pieces")
        t = lines[pos].split(" ")
        pos += 1
        if len(t) != 2 or not all(INT.fullmatch(x) for x in t):
            fail(f"box {b}, piece {j + 1}: {lines[pos - 1]!r} is not 'r c'")
        r, c = int(t[0]), int(t[1])
        if not (1 <= r <= 10**9 and 1 <= c <= 10**9):
            fail(f"box {b}, piece {j + 1}: a side is outside 1..10^9")
        squares += r * c
    if squares > 4 * 10**18:
        fail(f"box {b}: {squares} squares, more than 4*10^18")
if pos != len(lines):
    fail(f"{len(lines) - pos} extra lines after the last box")
