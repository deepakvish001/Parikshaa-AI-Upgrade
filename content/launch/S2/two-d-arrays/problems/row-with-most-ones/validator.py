import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
pos = 1
cells = 0
for case in range(t):
    if pos >= len(lines):
        fail(f"test {case + 1}: missing")
    head = lines[pos].split()
    if len(head) != 2:
        fail(f"line {pos + 1}: expected n and m")
    n, m = int(head[0]), int(head[1])
    if not 1 <= n <= 1000 or not 1 <= m <= 1000:
        fail(f"line {pos + 1}: n = {n}, m = {m} must be in 1..1000")
    cells += n * m
    if cells > 300000:
        fail(f"the sum of n * m is over 300000")
    pos += 1
    for r in range(n):
        if pos >= len(lines):
            fail(f"test {case + 1}: missing row {r}")
        parts = lines[pos].split(" ")
        if len(parts) != m:
            fail(f"line {pos + 1}: expected {m} numbers separated by single spaces")
        seen_one = False
        for p in parts:
            if p not in ("0", "1"):
                fail(f"line {pos + 1}: {p!r} is not 0 or 1")
            if p == "1":
                seen_one = True
            elif seen_one:
                fail(f"line {pos + 1}: a 0 comes after a 1, the row is not sorted")
        pos += 1
if pos != len(lines):
    fail(f"extra lines after test {t}")
