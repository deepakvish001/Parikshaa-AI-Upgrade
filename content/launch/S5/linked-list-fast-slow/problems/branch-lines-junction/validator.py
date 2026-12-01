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
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 3 * t + 1:
    fail(f"expected {3 * t + 1} lines, got {len(lines)}")
total = 0
for q in range(t):
    head = lines[1 + 3 * q].split()
    if len(head) != 3:
        fail(f"test {q + 1}: expected n, a and b")
    n, a, b = map(int, head)
    if n < 1:
        fail(f"test {q + 1}: n = {n} < 1")
    total += n
    if total > 50000:
        fail("the sum of n is above 5 * 10^4")
    if not (1 <= a <= n and 1 <= b <= n):
        fail(f"test {q + 1}: a or b is outside 1..n")
    val = list(map(int, lines[2 + 3 * q].split()))
    nxt = [0] + list(map(int, lines[3 + 3 * q].split()))
    if len(val) != n or len(nxt) != n + 1:
        fail(f"test {q + 1}: expected {n} codes and {n} links")
    for v in val:
        if not 1 <= v <= 10**6:
            fail(f"test {q + 1}: code {v} is outside 1..10^6")
    for v in nxt:
        if not 0 <= v <= n:
            fail(f"test {q + 1}: link {v} is outside 0..n")
    for start in (a, b):
        seen = set()
        cur = start
        while cur != 0:
            if cur in seen:
                fail(f"test {q + 1}: the line from {start} has a loop")
            seen.add(cur)
            cur = nxt[cur]
