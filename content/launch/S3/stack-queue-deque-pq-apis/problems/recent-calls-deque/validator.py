import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or W")
for name, tok in (("n", data[0]), ("W", data[1])):
    if not re.fullmatch(r"[1-9]\d*", tok):
        fail(f"{name}: {tok!r} is not a positive integer")
n, w = int(data[0]), int(data[1])
if not 1 <= n <= 120000:
    fail(f"n = {n} is outside 1..120000")
if not 1 <= w <= 2 * 10**9:
    fail(f"W = {w} is outside 1..2*10^9")
if len(data) != 2 + n:
    fail(f"expected {2 + n} tokens, got {len(data)}")
prev = 0
for i in range(n):
    tok = data[2 + i]
    if not re.fullmatch(r"[1-9]\d*", tok) or int(tok) > 2 * 10**9:
        fail(f"time {i + 1}: {tok!r} is outside 1..2*10^9")
    t = int(tok)
    if t < prev:
        fail(f"time {i + 1}: {t} is smaller than the time before it, {prev}")
    prev = t
