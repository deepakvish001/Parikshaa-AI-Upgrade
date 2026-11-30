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
asks = 0
for k in range(1, q + 1):
    parts = lines[k].split(" ")
    if parts[0] == "push" and len(parts) == 2:
        x = int(parts[1])
        if not 1 <= x <= 10**9:
            fail(f"line {k + 1}: plate {x} is outside 1..10^9")
    elif parts[0] in ("pop", "top", "size") and len(parts) == 1:
        asks += 1
    else:
        fail(f"line {k + 1}: bad operation {lines[k]!r}")
if asks == 0:
    fail("there must be at least one pop, top or size")
