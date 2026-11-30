import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and q")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 20000:
    fail(f"n = {n} is outside 1..20000")
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
if len(data) != 2 + n + 3 * q:
    fail(f"expected {2 + n + 3 * q} tokens, got {len(data)}")
for i in range(n):
    t = data[2 + i]
    if not t.isdigit() or not 0 <= int(t) <= 10**9:
        fail(f"reading {i + 1}: {t!r} is not an integer in 0..10^9")
pos = 2 + n
for j in range(q):
    l, r, k = data[pos], data[pos + 1], data[pos + 2]
    pos += 3
    if not (l.isdigit() and r.isdigit() and k.isdigit()):
        fail(f"query {j + 1}: not 3 non-negative integers")
    l, r, k = int(l), int(r), int(k)
    if not 1 <= l <= r <= n:
        fail(f"query {j + 1}: need 1 <= l <= r <= n, got {l} {r}")
    if not 0 <= k <= 10**9:
        fail(f"query {j + 1}: k = {k} is outside 0..10^9")
