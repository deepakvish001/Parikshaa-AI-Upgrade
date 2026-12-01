import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing m")
m = int(data[0])
if not 1 <= m <= 100000:
    fail(f"m = {m} is outside 1..100000")
if len(data) != 1 + 3 * m:
    fail(f"expected {1 + 3 * m} numbers, got {len(data)}")
W = 2 * 10 ** 9
for i in range(m):
    u, v, w = int(data[1 + 3 * i]), int(data[2 + 3 * i]), int(data[3 + 3 * i])
    if not 1 <= u <= 100000:
        fail(f"route {i + 1}: u = {u} is outside 1..100000")
    if not 1 <= v <= 100000:
        fail(f"route {i + 1}: v = {v} is outside 1..100000")
    if not -W <= w <= W:
        fail(f"route {i + 1}: w = {w} is outside -2 * 10^9..2 * 10^9")
