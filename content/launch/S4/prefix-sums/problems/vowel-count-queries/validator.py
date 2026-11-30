import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 3:
    fail("missing n, q or s")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
s = data[2]
if len(s) != n:
    fail(f"s has {len(s)} letters, expected {n}")
if any(not ("a" <= c <= "z") for c in s):
    fail("s must hold only lowercase letters a..z")
if len(data) != 3 + 2 * q:
    fail(f"expected {3 + 2 * q} tokens, got {len(data)}")
for k in range(q):
    a, b = data[3 + 2 * k], data[4 + 2 * k]
    if not a.isdigit() or not b.isdigit():
        fail(f"question {k + 1}: l and r must be integers")
    l, r = int(a), int(b)
    if not 1 <= l <= r <= n:
        fail(f"question {k + 1}: need 1 <= l <= r <= n, got {l} {r}")
