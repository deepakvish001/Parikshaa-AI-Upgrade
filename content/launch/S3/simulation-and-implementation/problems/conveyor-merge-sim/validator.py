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
        return [int(v) for v in lines[i].split()]
    except ValueError:
        fail(f"line {i + 1}: {what} must be integers")


head = ints(0, "n1 and n2")
if len(head) != 2:
    fail(f"line 1: expected 2 numbers, got {len(head)}")
n1, n2 = head
if n1 < 0 or n2 < 0 or not 1 <= n1 + n2 <= 100000:
    fail(f"n1 = {n1}, n2 = {n2}: each must be at least 0 and their sum in 1..100000")
if len(lines) != 1 + n1 + n2:
    fail(f"expected {1 + n1 + n2} lines, got {len(lines)}")
for i in range(1, 1 + n1 + n2):
    row = ints(i, "d and s")
    if len(row) != 2:
        fail(f"line {i + 1}: expected 2 numbers, got {len(row)}")
    d, s = row
    if not 0 <= d <= 10**12:
        fail(f"line {i + 1}: d = {d} is outside 0..10^12")
    if not 1 <= s <= 10**9:
        fail(f"line {i + 1}: s = {s} is outside 1..10^9")
