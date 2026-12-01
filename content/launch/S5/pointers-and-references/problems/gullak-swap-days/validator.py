import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("line 1: expected t")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
NUM = r"(0|[1-9][0-9]*)"
pos = 1
total = 0
for tc in range(t):
    if pos >= len(lines):
        fail(f"test {tc + 1}: missing")
    mm = re.fullmatch(NUM + " " + NUM + " " + NUM, lines[pos])
    if not mm:
        fail(f"line {pos + 1}: expected a b m")
    a, b, m = int(mm.group(1)), int(mm.group(2)), int(mm.group(3))
    if not (0 <= a <= 10**9 and 0 <= b <= 10**9):
        fail(f"line {pos + 1}: a or b outside 0..10^9")
    if m < 1:
        fail(f"line {pos + 1}: m must be at least 1")
    total += m
    if total > 50000:
        fail("the sum of m is above 50000")
    pos += 1
    for _ in range(m):
        if pos >= len(lines):
            fail("missing day lines")
        s = lines[pos]
        if s != "S":
            dm = re.fullmatch(r"[AB] " + NUM, s)
            if not dm or not 1 <= int(dm.group(1)) <= 10**9:
                fail(f"line {pos + 1}: bad day {s!r}")
        pos += 1
if pos != len(lines):
    fail("extra lines at the end")
