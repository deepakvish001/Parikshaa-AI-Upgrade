import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not POS.fullmatch(lines[0]) or int(lines[0]) > 100000:
    fail(f"q: {lines[0] if lines else ''!r} is outside 1..100000")
q = int(lines[0])
if len(lines) != q + 1:
    fail(f"expected {q} query lines, got {len(lines) - 1}")
total = 0
for j in range(1, q + 1):
    t = lines[j].split(" ")
    if t == ["2"]:
        if j == 1:
            fail("query 1 is 2, but the first query must be 1 x")
    elif len(t) == 2 and t[0] == "1":
        if not POS.fullmatch(t[1]) or int(t[1]) > 10**9:
            fail(f"query {j}: x = {t[1]!r} is outside 1..10^9")
        total += int(t[1])
    else:
        fail(f"query {j}: {lines[j]!r} is not '1 x' or '2'")
if total > 10**14:
    fail(f"the total {total} is over 10^14")
