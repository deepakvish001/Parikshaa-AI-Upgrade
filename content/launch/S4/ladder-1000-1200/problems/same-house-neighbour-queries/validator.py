import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"[1-9][0-9]*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 2:
    fail("expected the letters and q")
s = lines[0]
if not re.fullmatch(r"[a-z]{1,100000}", s):
    fail("line 1 must be 1 to 100000 lowercase letters")
n = len(s)
if not INT.fullmatch(lines[1]) or not 1 <= int(lines[1]) <= 100000:
    fail("q must be 1..100000")
q = int(lines[1])
if len(lines) != q + 2:
    fail(f"expected {q} questions, got {len(lines) - 2}")
for k in range(q):
    parts = lines[2 + k].split(" ")
    if len(parts) != 2 or not all(INT.fullmatch(x) for x in parts):
        fail(f"question {k + 1}: bad line {lines[2 + k]!r}")
    l, r = int(parts[0]), int(parts[1])
    if not 1 <= l <= r <= n:
        fail(f"question {k + 1}: need 1 <= l <= r <= n, got {l} {r}")
