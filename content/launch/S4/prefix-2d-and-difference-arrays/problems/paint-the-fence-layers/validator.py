import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"[1-9][0-9]*")
text = sys.stdin.read()
if not text.endswith("\n"):
    fail("the input must end with a newline")
lines = text[:-1].split("\n")
head = lines[0].split(" ")
if len(head) != 3 or not all(INT.fullmatch(t) for t in head):
    fail(f"first line {lines[0]!r} is not 3 positive integers")
n, m, k = map(int, head)
if not 1 <= n <= 1000000:
    fail(f"n = {n} is outside 1..1000000")
if not 1 <= m <= 50000:
    fail(f"m = {m} is outside 1..50000")
if not 1 <= k <= m:
    fail(f"k = {k} is outside 1..m")
if len(lines) != m + 1:
    fail(f"expected {m} painter lines, got {len(lines) - 1}")
for j in range(m):
    parts = lines[1 + j].split(" ")
    if len(parts) != 2 or not all(INT.fullmatch(t) for t in parts):
        fail(f"painter {j + 1}: {lines[1 + j]!r} is not 2 positive integers")
    l, r = int(parts[0]), int(parts[1])
    if not 1 <= l <= r <= n:
        fail(f"painter {j + 1}: need 1 <= l <= r <= n, got {l} {r}")
