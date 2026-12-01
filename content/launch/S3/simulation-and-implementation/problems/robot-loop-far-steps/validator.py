import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 4:
    fail("too few lines")


def ints(i, what):
    try:
        return [int(t) for t in lines[i].split()]
    except ValueError:
        fail(f"line {i + 1}: {what} must be integers")


head = ints(0, "m and q")
if len(head) != 2:
    fail(f"line 1: expected 2 numbers, got {len(head)}")
m, q = head
if not 1 <= m <= 100000:
    fail(f"m = {m} is outside 1..100000")
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
if len(lines) != 3 + q:
    fail(f"expected {3 + q} lines, got {len(lines)}")
s = lines[1]
if len(s) != m:
    fail(f"line 2: the string has length {len(s)}, expected {m}")
if any(c not in "UDLR" for c in s):
    fail("line 2: only the letters U, D, L and R are allowed")
for i in range(2, 2 + q):
    row = ints(i, "k")
    if len(row) != 1:
        fail(f"line {i + 1}: expected 1 number, got {len(row)}")
    if not 0 <= row[0] <= 10**18:
        fail(f"line {i + 1}: k = {row[0]} is outside 0..10^18")
row = ints(2 + q, "the dock")
if len(row) != 2:
    fail(f"line {3 + q}: expected 2 numbers, got {len(row)}")
for v in row:
    if not -10**12 <= v <= 10**12:
        fail(f"line {3 + q}: dock coordinate {v} is outside -10^12..10^12")
