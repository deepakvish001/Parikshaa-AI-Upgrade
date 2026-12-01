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
if len(head) != 2 or not all(re.fullmatch(r"[1-9][0-9]*", x) for x in head):
    fail(f"first line {lines[0]!r} is not 2 positive integers")
n, k = int(head[0]), int(head[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..n")
cs = lines[1].split(" ")
if len(cs) != n:
    fail(f"expected {n} customer counts on line 2, got {len(cs)}")
for i, x in enumerate(cs):
    if not re.fullmatch(r"0|[1-9][0-9]*", x):
        fail(f"c[{i + 1}] = {x!r} is not a non-negative integer")
    if int(x) > 10**9:
        fail(f"c[{i + 1}] = {x} is above 10^9")
ts = lines[2].split(" ")
if len(ts) != n:
    fail(f"expected {n} flags on line 3, got {len(ts)}")
for i, x in enumerate(ts):
    if x not in ("0", "1"):
        fail(f"t[{i + 1}] = {x!r} is not 0 or 1")
