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
if len(lines) != 2 * t + 1:
    fail(f"expected {2 * t + 1} lines, got {len(lines)}")
total = 0
for q in range(t):
    n = int(lines[1 + 2 * q])
    if not 1 <= n <= 100000:
        fail(f"test {q + 1}: n = {n} is outside 1..100000")
    p = [int(x) for x in lines[2 + 2 * q].split(" ")]
    if len(p) != n or sorted(p) != list(range(1, n + 1)):
        fail(f"test {q + 1}: not a permutation of 1..{n}")
    total += n
if total > 100000:
    fail(f"total n {total} > 100000")
