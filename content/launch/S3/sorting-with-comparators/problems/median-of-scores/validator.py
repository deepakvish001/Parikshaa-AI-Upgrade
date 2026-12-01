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
if not 1 <= n <= 99999:
    fail(f"n = {n} is outside 1..99999")
if n % 2 == 0:
    fail(f"n = {n} is even; it must be odd")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
for i in range(n):
    t = data[1 + i]
    if not re.fullmatch(r"0|[1-9]\d*", t) or int(t) > 10**6:
        fail(f"score {i + 1}: {t!r} is outside 0..10^6")
