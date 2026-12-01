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
if len(data) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} numbers, got {len(data)}")
TOP = 10 ** 18
for i in range(t):
    a, b = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    if not 1 <= a <= TOP:
        fail(f"question {i + 1}: a = {a} is outside 1..10^18")
    if not 1 <= b <= TOP:
        fail(f"question {i + 1}: b = {b} is outside 1..10^18")
