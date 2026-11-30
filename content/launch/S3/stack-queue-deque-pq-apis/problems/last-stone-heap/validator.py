import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
data = sys.stdin.read().split()
if not data or not POS.fullmatch(data[0]):
    fail("n must be a positive integer")
n = int(data[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} numbers, got {len(data)}")
for i in range(n):
    t = data[1 + i]
    if not POS.fullmatch(t) or int(t) > 10**12:
        fail(f"weight {i + 1} = {t!r} is outside 1..10^12")
