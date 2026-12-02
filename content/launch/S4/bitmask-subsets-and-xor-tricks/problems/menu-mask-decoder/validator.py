import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = r"0|[1-9][0-9]*"
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(INT, lines[0]):
    fail("first line is not n")
n = int(lines[0])
if not 1 <= n <= 20:
    fail(f"n = {n} is outside 1..20")
if len(lines) < n + 2:
    fail("input too short")
seen = set()
for i in range(n):
    parts = lines[1 + i].split(" ")
    if len(parts) != 2:
        fail(f"dish line {i}: expected a name and a price")
    w, p = parts
    if not re.fullmatch(r"[a-z]{1,10}", w):
        fail(f"dish {i}: name {w!r} is not 1..10 lowercase letters")
    if w == "none":
        fail(f"dish {i}: the name none is not allowed")
    if w in seen:
        fail(f"dish {i}: name {w} repeats")
    seen.add(w)
    if not re.fullmatch(INT, p) or not 1 <= int(p) <= 100000:
        fail(f"dish {i}: price {p!r} is outside 1..100000")
if not re.fullmatch(INT, lines[n + 1]):
    fail("line after the dishes is not q")
q = int(lines[n + 1])
if not 1 <= q <= 3000:
    fail(f"q = {q} is outside 1..3000")
if len(lines) != n + 2 + q:
    fail(f"expected {q} order codes, got {len(lines) - n - 2}")
for j in range(q):
    t = lines[n + 2 + j]
    if not re.fullmatch(INT, t) or not int(t) < (1 << n):
        fail(f"order {j + 1}: code {t!r} is not in 0 .. 2^n - 1")
