import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split(" ")
if len(head) != 2:
    fail("line 1: expected s and q")
s, q = int(head[0]), int(head[1])
if not 1 <= s <= 100000:
    fail(f"s = {s} is outside 1..100000")
if not 1 <= q <= 30000:
    fail(f"q = {q} is outside 1..30000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
prints = 0
for k in range(1, q + 1):
    parts = lines[k].split(" ")
    kind = parts[0]
    if kind == "add":
        if len(parts) != 3:
            fail(f"line {k + 1}: add needs a shelf and a book")
        x = int(parts[2])
        if not 1 <= x <= 10**12:
            fail(f"line {k + 1}: book {x} is outside 1..10^12")
    elif kind in ("take", "count"):
        if len(parts) != 2:
            fail(f"line {k + 1}: {kind} needs only a shelf")
        prints += 1
    else:
        fail(f"line {k + 1}: unknown query {kind!r}")
    i = int(parts[1])
    if not 1 <= i <= s:
        fail(f"line {k + 1}: shelf {i} is outside 1..{s}")
if prints == 0:
    fail("no take or count query, so the output would be empty")
