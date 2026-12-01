import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
q = int(lines[0])
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
size = 0
for i in range(1, q + 1):
    parts = lines[i].split()
    if len(parts) != 2 or parts[0] not in ("+", "-"):
        fail(f"line {i + 1}: expected '+ k' or '- k'")
    k = int(parts[1])
    if not 1 <= k <= 10**9:
        fail(f"line {i + 1}: k = {k} is outside 1..10^9")
    if parts[0] == "+":
        size += k
    else:
        if k > size:
            fail(f"line {i + 1}: removes {k} thalis but only {size} are on the rack")
        size -= k
