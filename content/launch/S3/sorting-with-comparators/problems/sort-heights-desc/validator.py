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
if not 1 <= n <= 5 * 10**4:
    fail(f"n = {n} is outside 1..5*10^4")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
for i in range(n):
    t = data[1 + i]
    if not re.fullmatch(r"-?(0|[1-9]\d*)", t) or t == "-0" or not -2 * 10**9 <= int(t) <= 2 * 10**9:
        fail(f"height {i + 1}: {t!r} is outside -2*10^9..2*10^9")
