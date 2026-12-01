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
    parts = lines[1 + 2 * q].split()
    if len(parts) != 2:
        fail(f"test {q + 1}: expected a b")
    a, b = int(parts[0]), int(parts[1])
    if not (1 <= a <= 10**9 and 1 <= b <= 10**9):
        fail(f"test {q + 1}: a or b is outside 1..10^9")
    s = lines[2 + 2 * q]
    if len(s) < 1 or any(ch not in "()" for ch in s):
        fail(f"test {q + 1}: the string must be non-empty and have only ( and )")
    total += len(s)
if total > 8 * 10**5:
    fail(f"total length {total} is more than 8 * 10^5")
