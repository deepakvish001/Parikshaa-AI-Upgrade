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
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for q in range(1, t + 1):
    parts = lines[q].split(" ")
    if len(parts) != 3:
        fail(f"line {q + 1}: expected 3 numbers")
    k, r, c = map(int, parts)
    if not 0 <= k <= 60:
        fail(f"line {q + 1}: k = {k} is outside 0..60")
    if not 1 <= r <= 2**k or not 1 <= c <= 2**k:
        fail(f"line {q + 1}: (r, c) = ({r}, {c}) is outside 1..2^{k}")
