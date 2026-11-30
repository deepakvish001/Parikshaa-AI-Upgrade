import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
INT = re.compile(r"0|-?[1-9]\d*")
M = 2 * 10**9
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or q")
if not POS.fullmatch(data[0]) or int(data[0]) > 200000:
    fail(f"n: {data[0]!r} is outside 1..200000")
if not POS.fullmatch(data[1]) or int(data[1]) > 100000:
    fail(f"q: {data[1]!r} is outside 1..100000")
n, q = int(data[0]), int(data[1])
if len(data) != 2 + n + 2 * q:
    fail(f"expected {2 + n + 2 * q} tokens, got {len(data)}")
for i in range(n):
    t = data[2 + i]
    if not INT.fullmatch(t) or abs(int(t)) > M:
        fail(f"amount {i + 1}: {t!r} is outside -2*10^9..2*10^9")
for j in range(2 * q):
    t = data[2 + n + j]
    if not INT.fullmatch(t) or abs(int(t)) > M:
        fail(f"query {j // 2 + 1}: {t!r} is outside -2*10^9..2*10^9")
