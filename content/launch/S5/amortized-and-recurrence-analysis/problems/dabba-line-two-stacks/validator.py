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
pops = 0
for i in range(1, q + 1):
    parts = lines[i].split()
    if parts == ["-"]:
        pops += 1
        continue
    if len(parts) != 2 or parts[0] != "+":
        fail(f"line {i + 1}: expected '+ x' or '-'")
    x = int(parts[1])
    if not 1 <= x <= 10**6:
        fail(f"line {i + 1}: x = {x} is outside 1..10^6")
if pops == 0:
    fail("there must be at least one '-' command")
