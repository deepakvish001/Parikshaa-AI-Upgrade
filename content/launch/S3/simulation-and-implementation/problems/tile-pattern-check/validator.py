import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9]\d* [1-9]\d* [1-9]\d*", lines[0]):
    fail("line 1 is not 'n m k'")
n, m, k = map(int, lines[0].split())
if not 1 <= n <= 500:
    fail(f"n = {n} is outside 1..500")
if not 1 <= m <= 500:
    fail(f"m = {m} is outside 1..500")
if not 1 <= k <= min(n, m, 50):
    fail(f"k = {k} is outside 1..min(n, m, 50)")
if len(lines) != 1 + n + k:
    fail(f"expected {1 + n + k} lines, got {len(lines)}")
for r in range(n):
    if len(lines[1 + r]) != m or not re.fullmatch(r"[a-z]+", lines[1 + r]):
        fail(f"floor row {r + 1} is not {m} lowercase letters")
for i in range(k):
    if len(lines[1 + n + i]) != k or not re.fullmatch(r"[a-z?]+", lines[1 + n + i]):
        fail(f"stencil row {i + 1} is not {k} characters of a-z and ?")
