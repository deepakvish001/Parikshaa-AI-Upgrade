import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9]\d*)")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or K")
if not re.fullmatch(r"[1-9]\d*", data[0]):
    fail(f"n: {data[0]!r} is not a positive integer")
n = int(data[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not INT.fullmatch(data[1]) or data[1] == "-0" or abs(int(data[1])) > 2 * 10**9:
    fail(f"K: {data[1]!r} is outside -2*10^9..2*10^9")
if len(data) != 2 + n:
    fail(f"expected {2 + n} tokens, got {len(data)}")
for i in range(n):
    t = data[2 + i]
    if not INT.fullmatch(t) or t == "-0" or abs(int(t)) > 10**9:
        fail(f"a_{i + 1}: {t!r} is outside -10^9..10^9")
