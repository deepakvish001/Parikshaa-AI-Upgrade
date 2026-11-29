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
if not 1 <= n <= 80000:
    fail(f"n = {n} is outside 1..80000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
seen = set()
for i, t in enumerate(data[1:]):
    if not re.fullmatch(r"[1-9]\d*", t) or int(t) > 10**9:
        fail(f"value {i + 1}: {t!r} is outside 1..10^9")
    if int(t) in seen:
        fail(f"value {i + 1}: {t} appears 2 times")
    seen.add(int(t))
