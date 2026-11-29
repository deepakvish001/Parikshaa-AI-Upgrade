import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and q")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 10**5:
    fail(f"n = {n} is outside 1..10^5")
if not 1 <= q <= 4 * 10**4:
    fail(f"q = {q} is outside 1..4*10^4")
if len(data) != 2 + 3 * q:
    fail(f"expected {2 + 3 * q} tokens, got {len(data)}")
for j in range(q):
    op, i, x = data[2 + 3 * j], int(data[3 + 3 * j]), int(data[4 + 3 * j])
    if op not in ("dep", "wd"):
        fail(f"operation {j + 1}: {op!r} is not dep or wd")
    if not 1 <= i <= n:
        fail(f"operation {j + 1}: account {i} is outside 1..{n}")
    if not 1 <= x <= 10**9:
        fail(f"operation {j + 1}: x = {x} is outside 1..10^9")
