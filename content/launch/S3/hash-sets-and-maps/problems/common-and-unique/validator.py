import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and m")
n, m = int(data[0]), int(data[1])
if not 1 <= n <= 40000:
    fail(f"n = {n} is outside 1..40000")
if not 1 <= m <= 40000:
    fail(f"m = {m} is outside 1..40000")
if len(data) != 2 + n + m:
    fail(f"expected {2 + n + m} tokens, got {len(data)}")
for i, t in enumerate(data[2:]):
    if not t.isdigit() or not 1 <= int(t) <= 10**9:
        fail(f"id {i + 1}: {t!r} is not an integer in 1..10^9")
