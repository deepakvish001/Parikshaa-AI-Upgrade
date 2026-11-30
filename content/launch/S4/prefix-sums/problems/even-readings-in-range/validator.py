import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and q")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 40000:
    fail(f"q = {q} is outside 1..40000")
if len(data) != 2 + n + 2 * q:
    fail(f"expected {2 + n + 2 * q} tokens, got {len(data)}")
for i, t in enumerate(data[2:2 + n]):
    if not re.fullmatch(r"-?\d+", t) or not -60 <= int(t) <= 60:
        fail(f"reading {i + 1}: {t!r} is not an integer in -60..60")
pos = 2 + n
for k in range(q):
    l, r = data[pos], data[pos + 1]
    pos += 2
    if not (l.isdigit() and r.isdigit()):
        fail(f"query {k + 1}: l and r must be integers")
    l, r = int(l), int(r)
    if not 1 <= l <= r <= n:
        fail(f"query {k + 1}: need 1 <= l <= r <= n, got {l} {r}")
