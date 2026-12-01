import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
n, m = map(int, lines[0].split())
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= m <= 40000:
    fail(f"m = {m} is outside 1..40000")
if len(lines) != m + 1:
    fail(f"expected {m + 1} lines, got {len(lines)}")
TAIL = n + 1
prv = list(range(-1, n + 1))
nxt = list(range(1, n + 3))
nxt[TAIL] = -1
total = 0
for i in range(1, m + 1):
    parts = lines[i].split()
    if len(parts) != 3:
        fail(f"line {i + 1}: expected a b c")
    a, b, c = map(int, parts)
    if not (1 <= a <= n and 1 <= b <= n and 0 <= c <= n):
        fail(f"line {i + 1}: a, b or c out of range")
    # walk from a to b; the block must be contiguous with a first, and must not contain c
    p, length = a, 1
    while p != b:
        if c == p:
            fail(f"line {i + 1}: c is inside the block")
        p = nxt[p]
        length += 1
        if p == TAIL:
            fail(f"line {i + 1}: b does not come after a")
    if c == b:
        fail(f"line {i + 1}: c is inside the block")
    total += length
    if total > 2 * 10**6:
        fail("the sum of block lengths is above 2 * 10^6")
    before, after = prv[a], nxt[b]
    nxt[before] = after
    prv[after] = before
    rest = nxt[c]
    nxt[c] = a
    prv[a] = c
    nxt[b] = rest
    prv[rest] = b
