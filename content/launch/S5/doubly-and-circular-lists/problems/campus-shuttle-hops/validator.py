import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 4:
    fail("too few lines")
n = int(lines[0])
if not 1 <= n <= 30000:
    fail(f"n = {n} is outside 1..30000")
code = list(map(int, lines[1].split()))
nxt = list(map(int, lines[2].split()))
if len(code) != n or len(nxt) != n:
    fail("line 2 and line 3 must have n numbers each")
if any(not 1 <= c <= 10**5 for c in code):
    fail("a stop code is outside 1..10^5")
if len(set(code)) != n:
    fail("stop codes must be distinct")
if any(not 1 <= x <= n for x in nxt):
    fail("a next link is outside 1..n")
seen = [False] * (n + 1)
p, steps = 1, 0
while not seen[p]:
    seen[p] = True
    p = nxt[p - 1]
    steps += 1
if p != 1 or steps != n:
    fail("the next links do not make one circle through all n stops")
q = int(lines[3])
if not 1 <= q <= 15000:
    fail(f"q = {q} is outside 1..15000")
if len(lines) != 4 + q:
    fail(f"expected {4 + q} lines, got {len(lines)}")
for i in range(q):
    parts = lines[4 + i].split()
    if len(parts) != 3:
        fail(f"ride {i + 1}: expected 3 numbers")
    a, s, t = map(int, parts)
    if not 1 <= a <= n:
        fail(f"ride {i + 1}: a = {a} is outside 1..n")
    if not (1 <= s <= 10**9 and 1 <= t <= 10**9):
        fail(f"ride {i + 1}: s or t is outside 1..10^9")
