import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def ints(line, where):
    if line != line.strip() or "  " in line or line == "":
        fail(f"{where}: numbers must be separated by single spaces")
    return [int(x) for x in line.split(" ")]


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
n = ints(lines[0], "line 1")
if len(n) != 1:
    fail("line 1: expected n")
n = n[0]
if not 1 <= n <= 10000:
    fail(f"n = {n} is outside 1..10000")
if len(lines) < n + 2:
    fail("input too short")
total = 0
sizes = []
for i in range(1, n + 1):
    row = ints(lines[i], f"line {i + 1}")
    k = row[0]
    if k < 0 or len(row) != k + 1:
        fail(f"line {i + 1}: k = {k} but {len(row) - 1} items")
    for v in row[1:]:
        if not 1 <= v <= 10**6:
            fail(f"line {i + 1}: item {v} is outside 1..10^6")
    total += k
    sizes.append(k)
if total > 50000:
    fail(f"{total} items in all, more than 5*10^4")
qline = ints(lines[n + 1], f"line {n + 2}")
if len(qline) != 1:
    fail(f"line {n + 2}: expected q")
q = qline[0]
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
if len(lines) != n + 2 + q:
    fail(f"expected {n + 2 + q} lines, got {len(lines)}")
for j in range(n + 2, n + 2 + q):
    row = ints(lines[j], f"line {j + 1}")
    if len(row) != 2:
        fail(f"line {j + 1}: expected s p")
    s, p = row
    if not 1 <= s <= n:
        fail(f"line {j + 1}: s = {s} is outside 1..{n}")
    if not 1 <= p <= 100000:
        fail(f"line {j + 1}: p = {p} is outside 1..10^5")
