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
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
for i in range(1, q + 1):
    parts = lines[i].split()
    if parts and parts[0] == "+" and len(parts) == 2:
        if not 1 <= int(parts[1]) <= 10**9:
            fail(f"line {i + 1}: x = {parts[1]} is outside 1..10^9")
    elif parts not in (["-"], ["?"]):
        fail(f"line {i + 1}: expected '+ x', '-' or '?'")
