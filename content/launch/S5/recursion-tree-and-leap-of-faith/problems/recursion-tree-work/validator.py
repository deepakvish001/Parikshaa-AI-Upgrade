import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
first = lines[0].split()
if len(first) != 1:
    fail("line 1: expected 1 number")
t = int(first[0])
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for q in range(1, t + 1):
    parts = lines[q].split(" ")
    if len(parts) != 4:
        fail(f"line {q + 1}: expected 4 numbers separated by single spaces")
    a, b, c, n = map(int, parts)
    if not 1 <= a <= 8:
        fail(f"line {q + 1}: a = {a} is outside 1..8")
    if not 2 <= b <= 10:
        fail(f"line {q + 1}: b = {b} is outside 2..10")
    if not 0 <= c <= 2:
        fail(f"line {q + 1}: c = {c} is outside 0..2")
    if not 1 <= n <= 10**18:
        fail(f"line {q + 1}: n = {n} is outside 1..10^18")
