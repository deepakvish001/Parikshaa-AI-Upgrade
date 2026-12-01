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
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total = 0
for q in range(t):
    head = lines[1 + 2 * q].split()
    if len(head) != 2:
        fail(f"test {q + 1}: expected 'n k'")
    n, k = int(head[0]), int(head[1])
    if not 2 <= n <= 10**5:
        fail(f"test {q + 1}: n = {n} is outside 2..10^5")
    if not 1 <= k <= n - 1:
        fail(f"test {q + 1}: k = {k} is outside 1..n-1")
    total += n
    p = lines[2 + 2 * q].split()
    if len(p) != n:
        fail(f"test {q + 1}: expected {n} prices, got {len(p)}")
    for v in p:
        x = int(v)
        if not 1 <= x <= 10**5:
            fail(f"test {q + 1}: price {x} is outside 1..10^5")
if total > 10**5:
    fail(f"sum of n = {total} is over 10^5")
