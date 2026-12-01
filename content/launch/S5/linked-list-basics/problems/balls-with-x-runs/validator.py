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
        fail(f"innings {c + 1}: expected n h x")
    n, h, x = map(int, head)
    if not 1 <= n <= 50000:
        fail(f"innings {c + 1}: n = {n} is outside 1..50000")
    total += n
    if not 1 <= h <= n:
        fail(f"innings {c + 1}: h = {h} is outside 1..n")
    if not 0 <= x <= 6:
        fail(f"innings {c + 1}: x = {x} is outside 0..6")
    run = [int(v) for v in lines[2 + 3 * c].split()]
    nxt = [int(v) for v in lines[3 + 3 * c].split()]
    if len(run) != n or len(nxt) != n:
        fail(f"innings {c + 1}: expected {n} runs and {n} links")
    if any(not 0 <= r <= 6 for r in run):
        fail(f"innings {c + 1}: a run value is outside 0..6")
    nxt = [0] + nxt
    if any(not 0 <= v <= n for v in nxt):
        fail(f"innings {c + 1}: a link is outside 0..n")
    seen = [False] * (n + 1)
    cur, steps = h, 0
    while cur != 0:
        if seen[cur]:
            fail(f"innings {c + 1}: the chain repeats card {cur}")
        seen[cur] = True
        steps += 1
        cur = nxt[cur]
    if steps != n:
        fail(f"innings {c + 1}: the chain from h has {steps} cards, not {n}")
if total > 50000:
    fail(f"the sum of n is {total} > 50000")
