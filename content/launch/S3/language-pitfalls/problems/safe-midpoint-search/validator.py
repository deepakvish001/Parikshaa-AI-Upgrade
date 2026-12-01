import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")


def ints(i, what):
    try:
        return [int(s) for s in lines[i].split()]
    except ValueError:
        fail(f"line {i + 1}: {what} must be integers")


head = ints(0, "q")
if len(head) != 1:
    fail(f"line 1: expected 1 number, got {len(head)}")
q = head[0]
if not 1 <= q <= 10000:
    fail(f"q = {q} is outside 1..10000")
if len(lines) != 1 + q:
    fail(f"expected {1 + q} lines, got {len(lines)}")
for i in range(1, q + 1):
    row = ints(i, "n and e")
    if len(row) != 2:
        fail(f"line {i + 1}: expected 2 numbers, got {len(row)}")
    n, e = row
    if not 1 <= n <= 2**63 - 1:
        fail(f"line {i + 1}: n = {n} is outside 1..9223372036854775807")
    if e not in (1, 2, 3):
        fail(f"line {i + 1}: e = {e} must be 1, 2 or 3")
