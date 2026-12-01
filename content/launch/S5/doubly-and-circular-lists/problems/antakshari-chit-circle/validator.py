import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail("expected 2 lines")
n = int(lines[0])
if not 1 <= n <= 60000:
    fail(f"n = {n} is outside 1..60000")
chits = list(map(int, lines[1].split()))
if len(chits) != n:
    fail(f"expected {n} chits, got {len(chits)}")
walk = 0
for i, k in enumerate(chits):
    if not 1 <= k <= 10**9:
        fail(f"chit {i + 1}: k = {k} is outside 1..10^9")
    r = n - i
    m = (k - 1) % r
    walk += min(m, r - m)
if walk > 2 * 10**6:
    fail(f"the sum of min(m, r - m) is {walk}, above 2 * 10^6")
