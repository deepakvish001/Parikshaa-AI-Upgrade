import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing t")
t = int(data[0])
if not 1 <= t <= 5 * 10 ** 4:
    fail(f"t = {t} is outside 1..5 * 10^4")
if len(data) != 1 + t:
    fail(f"expected {1 + t} numbers, got {len(data)}")
for i in range(t):
    n = int(data[1 + i])
    if not 0 <= n <= 10 ** 6:
        fail(f"question {i + 1}: n = {n} is outside 0..10^6")
