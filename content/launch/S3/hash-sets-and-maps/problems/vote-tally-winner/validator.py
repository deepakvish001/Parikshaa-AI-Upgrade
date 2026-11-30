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
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
NAME = re.compile(r"[a-z]{1,10}")
for i in range(n):
    if not NAME.fullmatch(data[1 + i]):
        fail(f"vote {i + 1}: {data[1 + i]!r} is not 1..10 lowercase letters")
