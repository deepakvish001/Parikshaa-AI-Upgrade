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
if not 1 <= n <= 8:
    fail(f"n = {n} is outside 1..8")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
names = data[1:]
for i, s in enumerate(names):
    if not re.fullmatch(r"[A-Z]{1,2}", s):
        fail(f"name {i + 1}: {s!r} is not 1 or 2 capital letters")
if len(set(names)) != n:
    fail("the names are not all different")
