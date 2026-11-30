import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and q")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 40000:
    fail(f"n = {n} is outside 1..40000")
if not 1 <= q <= 30000:
    fail(f"q = {q} is outside 1..30000")
if len(data) != 2 + n + 2 * q:
    fail(f"expected {2 + n + 2 * q} tokens, got {len(data)}")
for i in range(n):
    t = data[2 + i]
    if not t.isdigit() or not 0 <= int(t) < 2 ** 30:
        fail(f"code {i + 1}: {t!r} is not an integer in 0..2^30 - 1")
for k in range(q):
    a, b = data[2 + n + 2 * k], data[3 + n + 2 * k]
    if not a.isdigit() or not b.isdigit():
        fail(f"question {k + 1}: l and r must be integers")
    l, r = int(a), int(b)
    if not 1 <= l <= r <= n:
        fail(f"question {k + 1}: need 1 <= l <= r <= n, got {l} {r}")
