import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or h")
n, h = int(data[0]), int(data[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= h <= n:
    fail(f"h = {h} is outside 1..n")
if len(data) != 2 + 2 * n:
    fail(f"expected {2 + 2 * n} numbers, got {len(data)}")
nxt = [0] * (n + 1)
for i in range(1, n + 1):
    v, x = int(data[2 * i]), int(data[2 * i + 1])
    if not 0 <= v <= 10 ** 9:
        fail(f"card {i}: value {v} is outside 0..10^9")
    if not 0 <= x <= n:
        fail(f"card {i}: next {x} is outside 0..n")
    nxt[i] = x
seen = [False] * (n + 1)
cur = h
while cur != 0:
    if seen[cur]:
        fail(f"the chain from h = {h} visits card {cur} twice")
    seen[cur] = True
    cur = nxt[cur]
