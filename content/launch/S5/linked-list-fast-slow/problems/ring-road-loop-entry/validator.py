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
if len(lines) != 2 * t + 1:
    fail(f"expected {2 * t + 1} lines, got {len(lines)}")
total = 0
for q in range(t):
    head = lines[1 + 2 * q].split()
    if len(head) != 2:
        fail(f"test {q + 1}: expected n and s")
    n, s = int(head[0]), int(head[1])
    if n < 1:
        fail(f"test {q + 1}: n = {n} < 1")
    total += n
    if total > 100000:
        fail("the sum of n is above 10^5")
    if not 1 <= s <= n:
        fail(f"test {q + 1}: s = {s} is outside 1..n")
    nxt = lines[2 + 2 * q].split()
    if len(nxt) != n:
        fail(f"test {q + 1}: expected {n} links, got {len(nxt)}")
    for x in nxt:
        v = int(x)
        if not 0 <= v <= n:
            fail(f"test {q + 1}: link {v} is outside 0..n")
