import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 70000:
    fail(f"n = {n} is outside 1..70000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
for i, t in enumerate(data[1:]):
    try:
        v = int(t)
    except ValueError:
        fail(f"value {i + 1}: {t!r} is not an integer")
    if not -10**9 <= v <= 10**9:
        fail(f"value {i + 1}: {v} is outside -10^9..10^9")
