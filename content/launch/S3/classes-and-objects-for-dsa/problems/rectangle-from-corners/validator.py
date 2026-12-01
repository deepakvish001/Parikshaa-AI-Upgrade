import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing t")
t = int(data[0])
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
if len(data) != 1 + 4 * t:
    fail(f"expected {1 + 4 * t} numbers, got {len(data)}")
for i in range(t):
    x1, y1, x2, y2 = (int(v) for v in data[1 + 4 * i: 5 + 4 * i])
    for name, v in (("x1", x1), ("y1", y1), ("x2", x2), ("y2", y2)):
        if not 0 <= v <= 10**9:
            fail(f"rectangle {i + 1}: {name} = {v} is outside 0..10^9")
    if not x1 < x2:
        fail(f"rectangle {i + 1}: x1 = {x1} is not below x2 = {x2}")
    if not y1 < y2:
        fail(f"rectangle {i + 1}: y1 = {y1} is not below y2 = {y2}")
