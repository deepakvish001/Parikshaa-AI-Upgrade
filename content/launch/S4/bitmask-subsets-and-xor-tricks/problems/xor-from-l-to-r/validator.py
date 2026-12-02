import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = r"[1-9][0-9]*"
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(INT, lines[0]):
    fail("first line is not q")
q = int(lines[0])
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
if len(lines) != q + 1:
    fail(f"expected {q} pairs, got {len(lines) - 1}")
for k in range(q):
    w = lines[1 + k].split(" ")
    if len(w) != 2 or not all(re.fullmatch(INT, t) for t in w):
        fail(f"line {k + 2}: {lines[1 + k]!r} is not 2 positive integers")
    l, r = int(w[0]), int(w[1])
    if not 1 <= l <= r <= 10**18:
        fail(f"line {k + 2}: need 1 <= l <= r <= 10^18, got {l} {r}")
