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
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
total = 0
for k in range(1, t + 1):
    s = lines[k]
    if not s.isdigit() or str(int(s)) != s:
        fail(f"line {k + 1}: expected one integer n")
    n = int(s)
    if not 0 <= n <= 100000:
        fail(f"line {k + 1}: n = {n} is outside 0..100000")
    total += n
if total > 10 ** 6:
    fail(f"the sum of n is {total} > 10^6")
