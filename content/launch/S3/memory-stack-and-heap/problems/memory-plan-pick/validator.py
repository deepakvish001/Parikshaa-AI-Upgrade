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
    n, m = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    if not 1 <= n <= 10 ** 10:
        fail(f"question {i + 1}: n = {n} is outside 1..10^10")
    if not 1 <= m <= 1024:
        fail(f"question {i + 1}: M = {m} is outside 1..1024")
