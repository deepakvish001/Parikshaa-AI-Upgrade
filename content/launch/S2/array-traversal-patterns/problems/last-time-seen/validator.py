import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def numbers(k, line, count):
    if line != line.strip() or "  " in line:
        fail(f"line {k}: numbers must be separated by single spaces")
    parts = line.split()
    if len(parts) != count:
        fail(f"line {k}: expected {count} numbers, got {len(parts)}")
    for p in parts:
        v = int(p)
        if not 1 <= v <= 10**9:
            fail(f"line {k}: {v} is outside 1..10^9")


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected n and q")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 2000:
    fail(f"n = {n} is outside 1..2000")
if not 1 <= q <= 2000:
    fail(f"q = {q} is outside 1..2000")
numbers(2, lines[1], n)
numbers(3, lines[2], q)
