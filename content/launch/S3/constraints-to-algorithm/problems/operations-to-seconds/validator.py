import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing t")
t = int(data[0])
if not 1 <= t <= 10 ** 4:
    fail(f"t = {t} is outside 1..10^4")
if len(data) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} numbers, got {len(data)}")
for i in range(t):
    c, s = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    if not 1 <= c <= 10 ** 18:
        fail(f"query {i + 1}: c = {c} is outside 1..10^18")
    if not 1 <= s <= 10 ** 9:
        fail(f"query {i + 1}: s = {s} is outside 1..10^9")
