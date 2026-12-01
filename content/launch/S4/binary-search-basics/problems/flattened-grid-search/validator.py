import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()


def ints(line, where):
    parts = line.split(" ")
    out = []
    for t in parts:
        if not t or not (t.isdigit() or (t[0] == "-" and t[1:].isdigit())) or (len(t) > 1 and t[0] == "0"):
            fail(f"{where}: token {t!r} is not an integer")
        out.append(int(t))
    return out


if not lines:
    fail("empty input")
head = ints(lines[0], "line 1")
if len(head) != 3:
    fail("line 1 must have n, m and q")
n, m, q = head
if not 1 <= n <= 100000 or not 1 <= m <= 100000 or n * m > 100000:
    fail(f"n = {n}, m = {m} break 1 <= n, m and n * m <= 10^5")
if not 1 <= q <= 200000:
    fail(f"q = {q} is outside 1..200000")
if len(lines) != n + 2:
    fail(f"expected {n + 2} lines, got {len(lines)}")
prev = 0
for r in range(n):
    row = ints(lines[1 + r], f"line {2 + r}")
    if len(row) != m:
        fail(f"shelf {r + 1} has {len(row)} codes, expected {m}")
    for c, v in enumerate(row):
        if not 1 <= v <= 10**9:
            fail(f"code at shelf {r + 1}, slot {c + 1} = {v} is outside 1..10^9")
        if v <= prev:
            fail(f"codes are not strictly increasing at shelf {r + 1}, slot {c + 1}")
        prev = v
xs = ints(lines[n + 1], f"line {n + 2}")
if len(xs) != q:
    fail(f"expected {q} asked codes, got {len(xs)}")
for j, x in enumerate(xs):
    if not 1 <= x <= 10**9:
        fail(f"x[{j + 1}] = {x} is outside 1..10^9")
