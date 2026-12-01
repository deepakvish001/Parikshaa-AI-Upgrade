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
    if len(head) != 2:
        fail(f"chain {c + 1}: expected n h")
    n, h = map(int, head)
    if not 1 <= n <= 50000:
        fail(f"chain {c + 1}: n = {n} is outside 1..50000")
    total += n
    if not 1 <= h <= n:
        fail(f"chain {c + 1}: h = {h} is outside 1..n")
    tok = [int(x) for x in lines[2 + 3 * c].split()]
    nxt = [int(x) for x in lines[3 + 3 * c].split()]
    if len(tok) != n or len(nxt) != n:
        fail(f"chain {c + 1}: expected {n} tokens and {n} links")
    if any(not 1 <= x <= 100000 for x in tok):
        fail(f"chain {c + 1}: a token is outside 1..100000")
    tok = [0] + tok
    nxt = [0] + nxt
    if any(not 0 <= x <= n for x in nxt):
        fail(f"chain {c + 1}: a link is outside 0..n")
    seen = [False] * (n + 1)
    cur, steps, last = h, 0, 0
    while cur != 0:
        if seen[cur]:
            fail(f"chain {c + 1}: the chain repeats slip {cur}")
        seen[cur] = True
        if tok[cur] < last:
            fail(f"chain {c + 1}: tokens go down along the chain at slip {cur}")
        last = tok[cur]
        steps += 1
        cur = nxt[cur]
    if steps != n:
        fail(f"chain {c + 1}: the chain from h has {steps} slips, not {n}")
if total > 50000:
    fail(f"the sum of n is {total} > 50000")
