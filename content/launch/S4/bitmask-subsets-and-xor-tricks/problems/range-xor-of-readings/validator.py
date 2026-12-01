import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = r"0|[1-9][0-9]*"
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 4:
    fail("input too short")
if not re.fullmatch(INT, lines[0]):
    fail("first line is not n")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"expected {n} readings, got {len(parts)}")
for i, t in enumerate(parts):
    if not re.fullmatch(INT, t) or int(t) >= 1 << 30:
        fail(f"reading {i + 1}: {t!r} is not in 0 .. 2^30 - 1")
if not re.fullmatch(INT, lines[2]):
    fail("third line is not q")
q = int(lines[2])
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != 3 + q:
    fail(f"expected {q} questions, got {len(lines) - 3}")
for k in range(q):
    w = lines[3 + k].split(" ")
    if len(w) != 2 or not all(re.fullmatch(INT, t) for t in w):
        fail(f"question {k + 1}: {lines[3 + k]!r} is not 2 integers")
    l, r = int(w[0]), int(w[1])
    if not 1 <= l <= r <= n:
        fail(f"question {k + 1}: need 1 <= l <= r <= n, got {l} {r}")
