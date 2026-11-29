import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
parts = lines[1].split()
if len(parts) != n:
    fail(f"line 2: expected {n} numbers, got {len(parts)}")
if lines[1] != " ".join(parts):
    fail("line 2: numbers must be separated by single spaces")
a = [int(p) for p in parts]
for v in a:
    if not 1 <= v <= 1000000:
        fail(f"line 2: {v} is outside 1..1000000")
for i in range(1, n):
    if a[i] < a[i - 1]:
        fail(f"line 2: a[{i}] = {a[i]} is smaller than the value before it")
