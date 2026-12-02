import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2 or not all(re.fullmatch(r"[1-9][0-9]*", t) for t in head):
    fail(f"first line {lines[0]!r} is not 2 positive integers")
n, m = int(head[0]), int(head[1])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if not 1 <= m <= 50000:
    fail(f"m = {m} is outside 1..50000")
for name, line, cnt in (("A", lines[1], n), ("B", lines[2], m)):
    parts = line.split(" ")
    if len(parts) != cnt:
        fail(f"box {name}: expected {cnt} codes, got {len(parts)}")
    for i, t in enumerate(parts):
        if not re.fullmatch(r"[1-9][0-9]*", t):
            fail(f"box {name}, code {i + 1}: {t!r} is not a positive integer")
        if int(t) > 10**9:
            fail(f"box {name}, code {i + 1}: {t} is outside 1..10^9")
