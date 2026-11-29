import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def value(m, n):
    # Closed forms of A(m, n) for m <= 3. Big n for m = 3 is rejected before 2 ** (n + 3) is built.
    if m == 3 and n > 20:
        return 10**9
    return [n + 1, n + 2, 2 * n + 3, 2 ** (n + 3) - 3][m]


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 1000:
    fail(f"t = {t} is outside 1..1000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
total = 0
for q in range(1, t + 1):
    parts = lines[q].split()
    if len(parts) != 2:
        fail(f"line {q + 1}: expected 2 numbers")
    m, n = int(parts[0]), int(parts[1])
    if not 0 <= m <= 3:
        fail(f"line {q + 1}: m = {m} is outside 0..3")
    if not 0 <= n <= 4000:
        fail(f"line {q + 1}: n = {n} is outside 0..4000")
    a = value(m, n)
    if a > 4000:
        fail(f"line {q + 1}: A({m}, {n}) = {a} is above 4000")
    total += a
if total > 6000:
    fail(f"the answers add up to {total}, more than 6000")
