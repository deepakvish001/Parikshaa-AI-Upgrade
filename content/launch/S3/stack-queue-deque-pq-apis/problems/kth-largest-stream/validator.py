import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or k")
for name, tok in (("n", data[0]), ("k", data[1])):
    if not re.fullmatch(r"[1-9]\d*", tok):
        fail(f"{name}: {tok!r} is not a positive integer")
n, k = int(data[0]), int(data[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..n")
if len(data) != 2 + n:
    fail(f"expected {2 + n} tokens, got {len(data)}")
for i in range(n):
    tok = data[2 + i]
    if not re.fullmatch(r"[1-9]\d*", tok) or int(tok) > 10**6:
        fail(f"score {i + 1}: {tok!r} is outside 1..10^6")
