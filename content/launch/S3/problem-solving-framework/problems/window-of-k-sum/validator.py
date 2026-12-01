import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"0|-?[1-9]\d*")
POS = re.compile(r"[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2 or not all(POS.fullmatch(t) for t in head):
    fail(f"line 1: {lines[0]!r} is not 'n k'")
n, k = int(head[0]), int(head[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..n")
t = lines[1].split(" ")
if len(t) != n:
    fail(f"expected {n} values, got {len(t)}")
for j, v in enumerate(t):
    if not INT.fullmatch(v) or not -2 * 10**9 <= int(v) <= 2 * 10**9:
        fail(f"value {j + 1}: {v!r} is not an integer in -2000000000..2000000000")
