import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split()
if len(head) != 2 or not all(INT.match(t) for t in head):
    fail("line 1 must hold 2 integers n k")
n, k = map(int, head)
if not 1 <= n <= 30000:
    fail(f"n = {n} is outside 1..30000")
if not 1 <= k <= n * n:
    fail(f"k = {k} is outside 1..n*n = {n * n}")
if len(lines) != 1 + n:
    fail(f"expected {1 + n} lines, got {len(lines)}")
prev_s = prev_d = None
for i in range(n):
    toks = lines[1 + i].split()
    if len(toks) != 2 or not all(INT.match(t) for t in toks):
        fail(f"line {i + 2} must hold 2 integers s d")
    a, b = map(int, toks)
    if not -10**9 <= a <= 10**9:
        fail(f"s[{i + 1}] = {a} is outside -10^9..10^9")
    if not 0 <= b <= 10**9:
        fail(f"d[{i + 1}] = {b} is outside 0..10^9")
    if prev_s is not None and (a < prev_s or b < prev_d):
        fail(f"row {i + 1}: s and d must be non-decreasing")
    prev_s, prev_d = a, b
