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
if not 1 <= q <= 60000:
    fail(f"q = {q} is outside 1..60000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
asks = 0
for i in range(1, q + 1):
    p = lines[i].split(" ")
    if p[0] == "+" and len(p) == 2:
        x = int(p[1])
        if not 1 <= x <= 10**9:
            fail(f"line {i + 1}: x = {x} is outside 1..10^9")
    elif p[0] == "-" and len(p) == 1:
        pass
    elif p[0] == "?" and len(p) == 2:
        k = int(p[1])
        if not 1 <= k <= 60000:
            fail(f"line {i + 1}: k = {k} is outside 1..60000")
        asks += 1
    else:
        fail(f"line {i + 1}: bad command {lines[i]!r}")
if asks == 0:
    fail("no ? command")
