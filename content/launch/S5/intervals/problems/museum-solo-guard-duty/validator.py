import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
n = int(lines[0])
if not 1 <= n <= 3 * 10**4:
    fail(f"n = {n} is outside 1..3 * 10^4")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
by_guard = {}
for k in range(1, n + 1):
    p = lines[k].split()
    if len(p) != 3:
        fail(f"line {k + 1}: expected 'g l r'")
    g, l, r = int(p[0]), int(p[1]), int(p[2])
    if not 1 <= g <= 10**5:
        fail(f"line {k + 1}: g = {g} is outside 1..10^5")
    if not 0 <= l < r <= 10**6:
        fail(f"line {k + 1}: need 0 <= l < r <= 10^6, got {l} {r}")
    by_guard.setdefault(g, []).append((l, r))
for g, sh in by_guard.items():
    sh.sort()
    for (a, b), (c, d) in zip(sh, sh[1:]):
        if c < b:
            fail(f"guard {g} has overlapping shifts [{a}, {b}) and [{c}, {d})")
