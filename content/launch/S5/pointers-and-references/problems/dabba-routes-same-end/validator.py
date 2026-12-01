import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("line 1: expected t")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != 1 + 3 * t:
    fail(f"expected {1 + 3 * t} lines, got {len(lines)}")
total = 0
for tc in range(t):
    head = lines[1 + 3 * tc].split()
    if len(head) != 3:
        fail(f"test {tc + 1}: expected n x y")
    n, x, y = map(int, head)
    total += n
    if not 1 <= n <= 50000 or total > 50000:
        fail(f"test {tc + 1}: n = {n} too big, or the sum of n passes 50000")
    if not (1 <= x <= n and 1 <= y <= n):
        fail(f"test {tc + 1}: x or y outside 1..n")
    val = [int(v) for v in lines[2 + 3 * tc].split()]
    nxt = [int(v) for v in lines[3 + 3 * tc].split()]
    if len(val) != n or len(nxt) != n:
        fail(f"test {tc + 1}: expected n values and n arrows")
    for v in val:
        if not 1 <= v <= 10**6:
            fail(f"test {tc + 1}: code {v} outside 1..10^6")
    for j in nxt:
        if not 0 <= j <= n:
            fail(f"test {tc + 1}: arrow {j} outside 0..n")
    nxt = [0] + nxt
    for s in (x, y):
        cur, steps = s, 0
        while cur != 0:
            cur = nxt[cur]
            steps += 1
            if steps > n:
                fail(f"test {tc + 1}: the route from {s} loops")
