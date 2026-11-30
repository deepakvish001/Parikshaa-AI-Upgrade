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
if len(data) != 1 + 3 * t:
    fail(f"expected {1 + 3 * t} tokens, got {len(data)}")
for i in range(t):
    r, c, name = int(data[1 + 3 * i]), int(data[2 + 3 * i]), data[3 + 3 * i]
    if not 1 <= r <= 10 ** 6:
        fail(f"plan {i + 1}: r = {r} is outside 1..10^6")
    if not 1 <= c <= 10 ** 6:
        fail(f"plan {i + 1}: c = {c} is outside 1..10^6")
    if name not in ("char", "int", "long", "double"):
        fail(f"plan {i + 1}: unknown type {name}")
