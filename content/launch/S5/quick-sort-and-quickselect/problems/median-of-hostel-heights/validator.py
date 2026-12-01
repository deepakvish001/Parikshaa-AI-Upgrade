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
    if len(head) != 2:
        fail(f"test {c + 1}: expected n and d")
    n, d = int(head[0]), int(head[1])
    if not 1 <= n <= 100000:
        fail(f"test {c + 1}: n = {n} is outside 1..10^5")
    if not 0 <= d <= 3000000:
        fail(f"test {c + 1}: d = {d} is outside 0..3 * 10^6")
    total += n
    hs = lines[2 + 2 * c].split()
    if len(hs) != n:
        fail(f"test {c + 1}: expected {n} heights, got {len(hs)}")
    for h in hs:
        if not 1 <= int(h) <= 3000000:
            fail(f"test {c + 1}: height {h} is outside 1..3 * 10^6")
if total > 100000:
    fail(f"sum of n = {total} is more than 10^5")
