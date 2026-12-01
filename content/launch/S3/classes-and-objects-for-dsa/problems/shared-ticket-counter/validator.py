import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
while lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("missing k and q")
head = lines[0].split()
if len(head) != 2:
    fail("the first line must have exactly k and q")
k, q = int(head[0]), int(head[1])
if not 1 <= k <= 10**5:
    fail(f"k = {k} is outside 1..10^5")
if not 1 <= q <= 10**5:
    fail(f"q = {q} is outside 1..10^5")
if len(lines) != 1 + q:
    fail(f"expected {q} operation lines, got {len(lines) - 1}")
printed = 0
for j in range(q):
    parts = lines[1 + j].split()
    if parts == ["total"]:
        printed += 1
        continue
    if len(parts) != 2 or parts[0] not in ("inc", "get"):
        fail(f"operation {j + 1}: {lines[1 + j]!r} is not 'inc i', 'get i' or 'total'")
    i = int(parts[1])
    if not 1 <= i <= k:
        fail(f"operation {j + 1}: counter {i} is outside 1..{k}")
    if parts[0] == "get":
        printed += 1
if printed == 0:
    fail("there must be at least one get or total")
