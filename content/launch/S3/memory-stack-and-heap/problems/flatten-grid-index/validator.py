import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing r and c")
r, c = int(data[0]), int(data[1])
if r < 1 or c < 1 or r * c > 2 * 10 ** 5:
    fail(f"r = {r}, c = {c}: need r, c >= 1 and r * c <= 2 * 10^5")
pos = 2 + r * c
if len(data) <= pos:
    fail("missing grid values or q")
for k in range(2, pos):
    v = int(data[k])
    if not 0 <= v <= 9:
        fail(f"grid value {v} is outside 0..9")
q = int(data[pos])
if not 1 <= q <= 5 * 10 ** 4:
    fail(f"q = {q} is outside 1..5 * 10^4")
if len(data) != pos + 1 + 2 * q:
    fail(f"expected {pos + 1 + 2 * q} numbers, got {len(data)}")
for k in range(q):
    i, j = int(data[pos + 1 + 2 * k]), int(data[pos + 2 + 2 * k])
    if not (1 <= i <= r and 1 <= j <= c):
        fail(f"query {k + 1}: cell ({i}, {j}) is outside the grid")
