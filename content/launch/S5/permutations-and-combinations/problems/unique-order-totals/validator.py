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
if not 1 <= n <= 25:
    fail(f"n = {n} is outside 1..25")
if not 1 <= k <= 2500:
    fail(f"k = {k} is outside 1..2500")
a = lines[1].split()
if len(a) != n:
    fail(f"expected {n} prices, got {len(a)}")
for x in a:
    if str(int(x)) != x or not 1 <= int(x) <= 100:
        fail(f"price {x} is outside 1..100")
# ways[s] = number of different price lists (multisets of prices) with total s.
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
    fail(f"{ways[k]} orders with total k, more than 5000")
if sum(ways) > 100000:
    fail(f"{sum(ways)} different price lists with total at most k, more than 100000")
