import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2:
    fail("line 1: expected n and k")
n, k = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= k <= 100000:
    fail(f"k = {k} is outside 1..100000")
line = lines[1]
if line != line.strip() or "  " in line:
    fail("line 2: values must be separated by single spaces")
parts = line.split(" ")
if len(parts) != n:
    fail(f"line 2: expected {n} values, got {len(parts)}")
for p in parts:
    v = int(p)
    if not 1 <= v <= 10**6:
        fail(f"line 2: {v} is outside 1..10^6")
