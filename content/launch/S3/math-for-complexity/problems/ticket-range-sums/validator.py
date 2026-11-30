import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing q")
q = int(data[0])
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(data) != 1 + 2 * q:
    fail(f"expected {1 + 2 * q} numbers, got {len(data)}")
LIMIT = 10 ** 9
for i in range(q):
    l, r = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    if not -LIMIT <= l <= LIMIT:
        fail(f"query {i + 1}: l = {l} is outside -10^9..10^9")
    if not -LIMIT <= r <= LIMIT:
        fail(f"query {i + 1}: r = {r} is outside -10^9..10^9")
    if l > r:
        fail(f"query {i + 1}: l = {l} is greater than r = {r}")
