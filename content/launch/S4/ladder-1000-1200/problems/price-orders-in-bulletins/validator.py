import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"[1-9][0-9]*")


def ints(line, count, what):
    parts = line.split(" ")
    if len(parts) != count or not all(INT.fullmatch(x) for x in parts):
        fail(f"{what}: expected {count} positive integers, got {line[:40]!r}")
    return [int(x) for x in parts]


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 2:
    fail("too few lines")
n, m, k = ints(lines[0], 3, "line 1")
if not (1 <= n <= 100000 and 1 <= m <= 100000 and 1 <= k <= 100000):
    fail("n, m and k must be 1..100000")
if len(lines) != 2 + m + k:
    fail(f"expected {2 + m + k} lines, got {len(lines)}")
if any(v > 100000 for v in ints(lines[1], n, "rates")):
    fail("a rate is over 10^5")
for j in range(m):
    l, r, d = ints(lines[2 + j], 3, f"order {j + 1}")
    if not (l <= r <= n and d <= 100000):
        fail(f"order {j + 1}: need 1 <= l <= r <= n and d <= 10^5")
for b in range(k):
    x, y = ints(lines[2 + m + b], 2, f"bulletin {b + 1}")
    if not x <= y <= m:
        fail(f"bulletin {b + 1}: need 1 <= x <= y <= m")
