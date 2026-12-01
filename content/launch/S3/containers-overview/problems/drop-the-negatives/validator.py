import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 10**5:
    fail(f"n = {n} is outside 1..10^5")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
for i in range(n):
    t = data[1 + i]
    if not re.fullmatch(r"-?(0|[1-9]\d*)", t) or t == "-0" or not -10**6 <= int(t) <= 10**6:
        fail(f"number {i + 1}: {t!r} is outside -10^6..10^6")
