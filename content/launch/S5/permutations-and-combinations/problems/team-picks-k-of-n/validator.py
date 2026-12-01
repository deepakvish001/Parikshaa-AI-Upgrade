import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected 1 line, got {len(lines)}")
if not re.fullmatch(r"[1-9][0-9]? [1-9][0-9]?", lines[0]):
    fail("line 1: expected 'n k'")
n, k = map(int, lines[0].split())
if not 1 <= n <= 17:
    fail(f"n = {n} is outside 1..17")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..n")
