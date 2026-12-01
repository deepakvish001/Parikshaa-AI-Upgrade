import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != 1 + 3 * t:
    fail(f"expected {1 + 3 * t} lines, got {len(lines)}")
total = 0
for c in range(t):
    head = lines[1 + 3 * c].split()
    if len(head) != 3:
        fail(f"roster {c + 1}: expected n h k")
    n, h, k = map(int, head)
    if not 1 <= n <= 50000:
        fail(f"roster {c + 1}: n = {n} is outside 1..50000")
    total += n
    if not 1 <= h <= n:
        fail(f"roster {c + 1}: h = {h} is outside 1..n")
    if not 0 <= k <= 10**18:
        fail(f"roster {c + 1}: k = {k} is outside 0..10^18")
    badge = [int(x) for x in lines[2 + 3 * c].split()]
    nxt = [int(x) for x in lines[3 + 3 * c].split()]
    if len(badge) != n or len(nxt) != n:
        fail(f"roster {c + 1}: expected {n} badges and {n} links")
    if any(not 1 <= x <= 100000 for x in badge):
        fail(f"roster {c + 1}: a badge is outside 1..100000")
    nxt = [0] + nxt
    if any(not 0 <= x <= n for x in nxt):
        fail(f"roster {c + 1}: a link is outside 0..n")
    seen = [False] * (n + 1)
    cur, steps = h, 0
    while cur != 0:
        if seen[cur]:
            fail(f"roster {c + 1}: the chain repeats guard {cur}")
        seen[cur] = True
        steps += 1
        cur = nxt[cur]
    if steps != n:
        fail(f"roster {c + 1}: the chain from h has {steps} guards, not {n}")
if total > 50000:
    fail(f"the sum of n is {total} > 50000")
