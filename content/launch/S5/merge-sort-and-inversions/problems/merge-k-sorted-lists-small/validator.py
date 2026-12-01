import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
k = int(lines[0])
if not 1 <= k <= 1000:
    fail(f"k = {k} is outside 1..1000")
if len(lines) != k + 1:
    fail(f"expected {k + 1} lines, got {len(lines)}")
total = 0
for t in range(1, k + 1):
    parts = list(map(int, lines[t].split()))
    if not parts:
        fail(f"line {t + 1}: empty")
    m = parts[0]
    if m < 0 or len(parts) != m + 1:
        fail(f"line {t + 1}: says {m} numbers, has {len(parts) - 1}")
    vals = parts[1:]
    for x in vals:
        if not 1 <= x <= 10**9:
            fail(f"line {t + 1}: value {x} outside 1..10^9")
    for a, b in zip(vals, vals[1:]):
        if a > b:
            fail(f"line {t + 1}: list is not sorted")
    total += m
if not 1 <= total <= 70000:
    fail(f"total N = {total} is outside 1..7*10^4")
