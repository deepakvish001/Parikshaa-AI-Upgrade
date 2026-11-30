import sys
from collections import Counter


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected n and k")
n, k = int(head[0]), int(head[1])
if not 1 <= n <= 18:
    fail(f"n = {n} is outside 1..18")
if not 1 <= k <= 900:
    fail(f"k = {k} is outside 1..900")
a = lines[1].split()
if len(a) != n:
    fail(f"expected {n} prices, got {len(a)}")
for x in a:
    if str(int(x)) != x or not 1 <= int(x) <= 50:
        fail(f"price {x} is outside 1..50")
# Count the distinct bundles (multisets of prices) with total k: each distinct price v
# that appears c times can be used 0..c times.
ways = [1] + [0] * k
for v, c in Counter(map(int, a)).items():
    new = [0] * (k + 1)
    for s in range(k + 1):
        if ways[s]:
            for use in range(c + 1):
                if s + use * v > k:
                    break
                new[s + use * v] += ways[s]
    ways = new
if ways[k] > 5000:
    fail(f"{ways[k]} bundles, more than 5000")
