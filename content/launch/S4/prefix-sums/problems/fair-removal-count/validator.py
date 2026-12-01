import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
if not data[0].isdigit() or not 1 <= int(data[0]) <= 80000:
    fail(f"n = {data[0]!r} is outside 1..80000")
n = int(data[0])
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
for i, t in enumerate(data[1:]):
    if not t.isdigit() or not 1 <= int(t) <= 10**9:
        fail(f"weight {i + 1}: {t!r} is not an integer in 1..10^9")
