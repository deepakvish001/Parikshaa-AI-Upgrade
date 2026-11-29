import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
if not re.fullmatch(r"[1-9]\d*", data[0]):
    fail(f"n: {data[0]!r} is not a positive integer")
n = int(data[0])
if not 1 <= n <= 40000:
    fail(f"n = {n} is outside 1..40000")
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} numbers, got {len(data)}")
M = 2 * 10**9
for k in range(n):
    a, b = data[1 + 2 * k], data[2 + 2 * k]
    for t in (a, b):
        if not re.fullmatch(r"0|-?[1-9]\d*", t):
            fail(f"booking {k + 1}: {t!r} is not an integer")
    l, r = int(a), int(b)
    if not -M <= l <= r <= M:
        fail(f"booking {k + 1}: need -2 * 10^9 <= l <= r <= 2 * 10^9, got {l} {r}")
