import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


NAT = re.compile(r"[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 4:
    fail(f"expected at least 4 lines, got {len(lines)}")
h = lines[0].split(" ")
if len(h) != 2 or not all(NAT.fullmatch(x) for x in h):
    fail(f"line 1: {lines[0]!r} is not 'n m'")
n, m = map(int, h)
if not (1 <= n <= 500 and 1 <= m <= 500):
    fail(f"n = {n}, m = {m}: each must be in 1..500")
if len(lines) != n + 3:
    fail(f"expected {n + 3} lines, got {len(lines)}")
s = lines[1].split(" ")
if len(s) != 2 or not all(NAT.fullmatch(x) for x in s):
    fail(f"line 2: {lines[1]!r} is not 'r c'")
r, c = map(int, s)
if not (1 <= r <= n and 1 <= c <= m):
    fail(f"start ({r}, {c}) is outside the courtyard")
for i in range(n):
    if not re.fullmatch(r"[.#]{%d}" % m, lines[2 + i]):
        fail(f"row {i + 1}: expected {m} characters of '.' or '#'")
if lines[1 + r][c - 1] != ".":
    fail("the start tile has a pot")
cmds = lines[n + 2]
if not re.fullmatch(r"[UDLR]{1,500000}", cmds):
    fail("the command line must be 1..500000 letters from U, D, L, R")
