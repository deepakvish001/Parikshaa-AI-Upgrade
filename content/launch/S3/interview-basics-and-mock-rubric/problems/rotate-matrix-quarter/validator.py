import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split(" ")
if len(head) != 3 or not all(re.fullmatch(r"[1-9]\d*", x) for x in head):
    fail(f"line 1: {lines[0]!r} is not 'n m q'")
n, m, q = (int(x) for x in head)
if not 1 <= n <= 500 or not 1 <= m <= 500:
    fail(f"n = {n}, m = {m}: each must be in 1..500")
if not 1 <= q <= 200000:
    fail(f"q = {q} is outside 1..200000")
if len(lines) != n + 2:
    fail(f"expected {n + 2} lines, got {len(lines)}")
for i in range(1, n + 1):
    if not re.fullmatch(r"[0-9A-Z]{%d}" % m, lines[i]):
        fail(f"row {i}: {lines[i]!r} is not {m} labels from 0-9 and A-Z")
if not re.fullmatch(r"[LR]{%d}" % q, lines[n + 1]):
    fail(f"last line is not {q} commands L or R")
