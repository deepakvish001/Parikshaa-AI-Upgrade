import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = r"0|[1-9][0-9]*"
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(INT, lines[0]):
    fail("first line is not q")
q = int(lines[0])
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
if len(lines) != q + 1:
    fail(f"expected {q} masks, got {len(lines) - 1}")
total = 0
for k in range(q):
    t = lines[1 + k]
    if not re.fullmatch(INT, t) or int(t) >= 1 << 20:
        fail(f"mask {k + 1}: {t!r} is not in 0 .. 2^20 - 1")
    total += 1 << bin(int(t)).count("1")
if total > 80000:
    fail(f"the masks have {total} submasks in total, more than 80000")
