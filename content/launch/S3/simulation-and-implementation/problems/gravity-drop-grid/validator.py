import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9]\d* [1-9]\d*", lines[0]):
    fail("line 1 is not 'n m'")
n, m = map(int, lines[0].split())
if not 1 <= n <= 1000:
    fail(f"n = {n} is outside 1..1000")
if not 1 <= m <= 1000:
    fail(f"m = {m} is outside 1..1000")
if len(lines) != 1 + n:
    fail(f"expected {1 + n} lines for n = {n}, got {len(lines)}")
for r in range(n):
    if len(lines[1 + r]) != m or not re.fullmatch(r"[.*#]+", lines[1 + r]):
        fail(f"row {r + 1} is not {m} characters of . * #")
