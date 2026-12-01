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
if not 1 <= n <= 100000 or not 1 <= m <= 100000:
    fail(f"n = {n} or m = {m} is outside 1..100000")
for name, line, cnt in (("A", lines[1], n), ("B", lines[2], m)):
    parts = line.split(" ")
    if len(parts) != cnt:
        fail(f"list {name}: expected {cnt} values, got {len(parts)}")
    prev = None
    for k, t in enumerate(parts):
        if not re.fullmatch(r"-?(0|[1-9][0-9]*)", t) or t == "-0":
            fail(f"list {name}, value {k + 1}: {t!r} is not an integer")
        v = int(t)
        if not -10**9 <= v <= 10**9:
            fail(f"list {name}, value {k + 1}: {v} is outside -10^9..10^9")
        if prev is not None and v < prev:
            fail(f"list {name} is not in non-decreasing order at value {k + 1}")
        prev = v
