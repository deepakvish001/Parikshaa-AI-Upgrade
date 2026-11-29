import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("missing q")
try:
    q = int(lines[0])
except ValueError:
    fail("q is not an integer")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != 1 + q:
    fail(f"expected {1 + q} lines, got {len(lines)}")
book = {}
medians = 0
L = 2 * 10**9
for i in range(1, q + 1):
    parts = lines[i].split()
    if parts == ["median"]:
        medians += 1
        continue
    if len(parts) != 2 or parts[0] not in ("add", "remove"):
        fail(f"line {i + 1}: expected 'add x', 'remove x' or 'median', got {lines[i]!r}")
    try:
        x = int(parts[1])
    except ValueError:
        fail(f"line {i + 1}: {parts[1]!r} is not an integer")
    if not -L <= x <= L:
        fail(f"line {i + 1}: {x} is outside -2*10^9..2*10^9")
    if parts[0] == "add":
        book[x] = book.get(x, 0) + 1
    else:
        c = book.get(x, 0)
        if c == 0:
            fail(f"line {i + 1}: remove {x}, but no value {x} is in the book")
        book[x] = c - 1
if medians == 0:
    fail("no median line")
