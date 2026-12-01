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
if len(lines) != 1 + 6 * t:
    fail(f"expected {1 + 6 * t} lines, got {len(lines)}")
total = 0
for c in range(t):
    for w in range(2):
        base = 1 + 6 * c + 3 * w
        head = lines[base].split()
        if len(head) != 2:
            fail(f"pair {c + 1}, number {w + 1}: expected len head")
        n, h = map(int, head)
        if not 1 <= n <= 100000:
            fail(f"pair {c + 1}: length {n} is outside 1..100000")
        total += n
        if not 1 <= h <= n:
            fail(f"pair {c + 1}: head {h} is outside 1..{n}")
        val = [int(x) for x in lines[base + 1].split()]
        nxt = [int(x) for x in lines[base + 2].split()]
        if len(val) != n or len(nxt) != n:
            fail(f"pair {c + 1}, number {w + 1}: expected {n} digits and {n} links")
        if any(not 0 <= d <= 9 for d in val):
            fail(f"pair {c + 1}: a digit is outside 0..9")
        val = [0] + val
        nxt = [0] + nxt
        if any(not 0 <= x <= n for x in nxt):
            fail(f"pair {c + 1}: a link is outside 0..{n}")
        seen = [False] * (n + 1)
        cur, steps = h, 0
        while cur != 0:
            if seen[cur]:
                fail(f"pair {c + 1}: the chain repeats slip {cur}")
            seen[cur] = True
            steps += 1
            cur = nxt[cur]
        if steps != n:
            fail(f"pair {c + 1}: the chain has {steps} slips, not {n}")
        if n > 1 and val[h] == 0:
            fail(f"pair {c + 1}, number {w + 1}: a leading zero")
if total > 100000:
    fail(f"the total number of digits is {total} > 100000")
