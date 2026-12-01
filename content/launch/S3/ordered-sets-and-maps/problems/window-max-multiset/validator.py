import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or k")
if not re.fullmatch(r"[1-9]\d*", data[0]) or not re.fullmatch(r"[1-9]\d*", data[1]):
    fail("n and k must be positive integers")
n, k = int(data[0]), int(data[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..{n}")
if len(data) != 2 + n:
    fail(f"expected {2 + n} numbers, got {len(data)}")
for i in range(n):
    t = data[2 + i]
    if not re.fullmatch(r"0|-?[1-9]\d*", t) or not -2 * 10**9 <= int(t) <= 2 * 10**9:
        fail(f"value {i + 1} = {t!r} is outside -2 * 10^9 .. 2 * 10^9")
