import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 2:
    fail("expected at least 2 lines")


def ints(i, what):
    try:
        return [int(s) for s in lines[i].split()]
    except ValueError:
        fail(f"line {i + 1}: {what} must be integers")


head = ints(0, "n and m")
if len(head) != 2:
    fail(f"line 1: expected 2 numbers, got {len(head)}")
n, m = head
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= m <= 100000:
    fail(f"m = {m} is outside 1..100000")
if len(lines) != 2 + m:
    fail(f"expected {2 + m} lines, got {len(lines)}")
par = ints(1, "the parents")
if len(par) != n:
    fail(f"line 2: expected {n} parents, got {len(par)}")
for i, p in enumerate(par, start=1):
    if not (p == 0 or 1 <= p < i):
        fail(f"record {i}: parent {p} must be 0 or between 1 and {i - 1}")
for k in range(m):
    row = ints(2 + k, "an order")
    if not row or row[0] not in (1, 2, 3):
        fail(f"line {k + 3}: the order type must be 1, 2 or 3")
    if row[0] == 2:
        if len(row) != 1:
            fail(f"line {k + 3}: order 2 has no record id")
    else:
        if len(row) != 2:
            fail(f"line {k + 3}: order {row[0]} needs exactly 1 record id")
        if not 1 <= row[1] <= n:
            fail(f"line {k + 3}: record {row[1]} is outside 1..{n}")
