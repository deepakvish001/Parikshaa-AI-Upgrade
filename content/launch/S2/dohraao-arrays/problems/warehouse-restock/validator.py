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
if not 1 <= t <= 1000:
    fail(f"t = {t} is outside 1..1000")
pos = 1
total_n = 0
for case in range(t):
    if pos >= len(lines):
        fail(f"test {case + 1}: missing the line with n and r")
    head = lines[pos].split()
    if len(head) != 2:
        fail(f"line {pos + 1}: expected n and r")
    n, r = int(head[0]), int(head[1])
    if n < 1:
        fail(f"line {pos + 1}: n = {n} must be at least 1")
    if not 1 <= r <= 10**9:
        fail(f"line {pos + 1}: r = {r} is outside 1..10^9")
    total_n += n
    if total_n > 200000:
        fail("the sum of n is above 200000")
    pos += 1
    for k in range(n):
        if pos >= len(lines):
            fail(f"test {case + 1}: expected {n} records")
        parts = lines[pos].split()
        if len(parts) != 2:
            fail(f"line {pos + 1}: expected id and qty")
        item_id, q = int(parts[0]), int(parts[1])
        if not 1 <= item_id <= 1000:
            fail(f"line {pos + 1}: id = {item_id} is outside 1..1000")
        if not 1 <= q <= 1000:
            fail(f"line {pos + 1}: qty = {q} is outside 1..1000")
        pos += 1
if pos != len(lines):
    fail(f"expected {pos} lines, got {len(lines)}")
