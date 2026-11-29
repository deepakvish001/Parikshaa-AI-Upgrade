import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or m")
n, m = int(data[0]), int(data[1])
if not 1 <= n <= 10**5:
    fail(f"n = {n} is outside 1..10^5")
if not 1 <= m <= 10**4:
    fail(f"m = {m} is outside 1..10^4")
if len(data) != 2 + n + m:
    fail(f"expected {2 + n + m} tokens, got {len(data)}")
NAME = re.compile(r"[a-z]{1,6}")
for i in range(n):
    if not NAME.fullmatch(data[2 + i]):
        fail(f"name {i + 1}: {data[2 + i]!r} is not 1..6 lowercase letters")
for i in range(m):
    k = data[2 + n + i]
    if not re.fullmatch(r"0|[1-9]\d*", k) or int(k) > 10**18:
        fail(f"k {i + 1}: {k!r} is outside 0..10^18")
