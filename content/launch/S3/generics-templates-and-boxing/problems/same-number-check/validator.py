import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


NUM = re.compile(r"-?(0|[1-9][0-9]*)")
data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 40000:
    fail(f"n = {n} is outside 1..40000")
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} numbers, got {len(data)}")
for i in range(2 * n):
    v = data[1 + i]
    if not NUM.fullmatch(v) or v == "-0":
        fail(f"pair {i // 2 + 1}: {v!r} is not a plain integer")
    if abs(int(v)) > 10 ** 9:
        fail(f"pair {i // 2 + 1}: {v} is outside -10^9..10^9")
