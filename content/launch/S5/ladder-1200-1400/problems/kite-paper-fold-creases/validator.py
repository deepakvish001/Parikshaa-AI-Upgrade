import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
q = int(lines[0])
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
for i in range(1, q + 1):
    parts = lines[i].split()
    if len(parts) != 2:
        fail(f"line {i + 1}: expected n and p")
    n, p = int(parts[0]), int(parts[1])
    if not 1 <= n <= 60:
        fail(f"line {i + 1}: n = {n} is outside 1..60")
    if not 1 <= p <= (1 << n) - 1:
        fail(f"line {i + 1}: p = {p} is outside 1..2^n - 1")
