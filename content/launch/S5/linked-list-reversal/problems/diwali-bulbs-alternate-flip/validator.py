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
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total = 0
for c in range(t):
    head = lines[1 + 2 * c].split()
    if len(head) != 3:
        fail(f"string {c + 1}: expected n k h")
    n, k, h = map(int, head)
    if not 1 <= n <= 100000:
        fail(f"string {c + 1}: n = {n} is outside 1..100000")
    total += n
    if not 1 <= k <= n:
        fail(f"string {c + 1}: k = {k} is outside 1..n")
    if not 1 <= h <= n:
        fail(f"string {c + 1}: h = {h} is outside 1..n")
    nxt = [int(x) for x in lines[2 + 2 * c].split()]
    if len(nxt) != n:
        fail(f"string {c + 1}: expected {n} links")
    nxt = [0] + nxt
    if any(not 0 <= x <= n for x in nxt):
        fail(f"string {c + 1}: a link is outside 0..n")
    seen = [False] * (n + 1)
    cur, steps = h, 0
    while cur != 0:
        if seen[cur]:
            fail(f"string {c + 1}: the chain repeats bulb {cur}")
        seen[cur] = True
        steps += 1
        cur = nxt[cur]
    if steps != n:
        fail(f"string {c + 1}: the chain from h has {steps} bulbs, not {n}")
if total > 100000:
    fail(f"the sum of n is {total} > 100000")
