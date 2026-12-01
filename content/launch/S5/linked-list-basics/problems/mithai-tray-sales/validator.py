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
if not 1 <= t <= 1000:
    fail(f"t = {t} is outside 1..1000")
if len(lines) != 1 + 3 * t:
    fail(f"expected {1 + 3 * t} lines, got {len(lines)}")
total = 0
for c in range(t):
    head = lines[1 + 3 * c].split()
    if len(head) != 2:
        fail(f"tray {c + 1}: expected n q")
    n, q = map(int, head)
    if not 1 <= n <= 2000:
        fail(f"tray {c + 1}: n = {n} is outside 1..2000")
    if not 1 <= q <= n:
        fail(f"tray {c + 1}: q = {q} is outside 1..n")
    total += n
    a = lines[2 + 3 * c].split()
    if len(a) != n:
        fail(f"tray {c + 1}: expected {n} codes")
    if any(not 1 <= int(x) <= 10**6 for x in a):
        fail(f"tray {c + 1}: a code is outside 1..10^6")
    ps = [int(x) for x in lines[3 + 3 * c].split()]
    if len(ps) != q:
        fail(f"tray {c + 1}: expected {q} positions")
    for j, p in enumerate(ps):
        if not 1 <= p <= n - j:
            fail(f"tray {c + 1}: sale {j + 1} asks for position {p}, but only {n - j} boxes are left")
if total > 2000:
    fail(f"the sum of n is {total} > 2000")
