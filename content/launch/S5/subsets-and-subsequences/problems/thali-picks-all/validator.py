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
    fail("line 1: expected 'n B'")
n, budget = int(head[0]), int(head[1])
if not 1 <= n <= 12:
    fail(f"n = {n} is outside 1..12")
if not 0 <= budget <= 12000:
    fail(f"B = {budget} is outside 0..12000")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"line 2: expected {n} prices, got {len(parts)}")
for p in parts:
    if not 1 <= int(p) <= 1000:
        fail(f"price {p} is outside 1..1000")
