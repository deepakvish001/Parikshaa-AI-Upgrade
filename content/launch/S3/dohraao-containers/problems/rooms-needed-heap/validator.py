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
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} tokens, got {len(data)}")
for i in range(n):
    a, b = data[1 + 2 * i], data[2 + 2 * i]
    for name, t in (("s", a), ("e", b)):
        if not re.fullmatch(r"0|[1-9]\d*", t) or int(t) > 10**6:
            fail(f"meeting {i + 1}: {name} = {t!r} is outside 0..10^6")
    if not int(a) < int(b):
        fail(f"meeting {i + 1}: s = {a} is not less than e = {b}")
