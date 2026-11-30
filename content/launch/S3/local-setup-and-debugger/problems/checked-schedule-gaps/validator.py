import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
INT = re.compile(r"0|-?[1-9]\d*")
data = sys.stdin.read().split()
if not data:
    fail("missing n")
if not POS.fullmatch(data[0]) or not 2 <= int(data[0]) <= 100000:
    fail(f"n: {data[0]!r} is outside 2..100000")
n = int(data[0])
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
seen = set()
for i in range(n):
    t = data[1 + i]
    if not INT.fullmatch(t) or abs(int(t)) > 2 * 10**9:
        fail(f"time {i + 1}: {t!r} is outside -2 * 10^9..2 * 10^9")
    if int(t) in seen:
        fail(f"time {i + 1}: {t} appears 2 times, but the times must be distinct")
    seen.add(int(t))
