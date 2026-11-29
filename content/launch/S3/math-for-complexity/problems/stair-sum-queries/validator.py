import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing t")
t = int(data[0])
if not 1 <= t <= 100000:
    fail(f"t = {t} is outside 1..100000")
if len(data) != 1 + t:
    fail(f"expected {1 + t} numbers, got {len(data)}")
for i in range(t):
    n = int(data[1 + i])
    if not 1 <= n <= 10 ** 9:
        fail(f"question {i + 1}: n = {n} is outside 1..10^9")
