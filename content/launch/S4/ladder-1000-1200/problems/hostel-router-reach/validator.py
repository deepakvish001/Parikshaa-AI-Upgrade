import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


NUM = re.compile(r"-?(0|[1-9][0-9]*)")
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
if not 1 <= n <= 100000 or not 1 <= m <= 100000:
    fail(f"n = {n} or m = {m} is outside 1..100000")
for which, line, cnt in (("room", lines[1], n), ("router", lines[2], m)):
    parts = line.split(" ")
    if len(parts) != cnt:
        fail(f"expected {cnt} {which} positions, got {len(parts)}")
    for i, t in enumerate(parts):
        if not NUM.fullmatch(t) or t == "-0":
            fail(f"{which} {i + 1}: {t!r} is not an integer")
        if not -10**9 <= int(t) <= 10**9:
            fail(f"{which} {i + 1}: {t} is outside -10^9..10^9")
