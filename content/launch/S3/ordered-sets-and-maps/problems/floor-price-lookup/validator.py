import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or q")
for name, t in (("n", data[0]), ("q", data[1])):
    if not re.fullmatch(r"[1-9]\d*", t):
        fail(f"{name}: {t!r} is not a positive integer")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 40000:
    fail(f"n = {n} is outside 1..40000")
if not 1 <= q <= 40000:
    fail(f"q = {q} is outside 1..40000")
if len(data) != 2 + n + q:
    fail(f"expected {2 + n + q} tokens, got {len(data)}")
for i in range(n + q):
    t = data[2 + i]
    what = f"price {i + 1}" if i < n else f"budget {i - n + 1}"
    if not re.fullmatch(r"[1-9]\d*", t) or int(t) > 10**9:
        fail(f"{what}: {t!r} is outside 1..10^9")
