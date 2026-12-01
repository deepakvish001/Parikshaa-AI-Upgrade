import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9]\d*", lines[0]):
    fail("line 1 must be q")
q = int(lines[0])
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
for j in range(1, q + 1):
    s = lines[j]
    t = re.fullmatch(r"T (\d\d):(\d\d)", s)
    if t:
        if int(t.group(1)) > 23 or int(t.group(2)) > 59:
            fail(f"line {j + 1}: {s!r} is not a time from 00:00 to 23:59")
        continue
    c = re.fullmatch(r"C (0|[1-9]\d{0,2})(\.5)?", s)
    if not c:
        fail(f"line {j + 1}: {s!r} is not 'T hh:mm' or 'C a'")
    if 2 * int(c.group(1)) + (1 if c.group(2) else 0) > 360:
        fail(f"line {j + 1}: the angle is more than 180")
