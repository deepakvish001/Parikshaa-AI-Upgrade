import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected n and q")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 20000:
    fail(f"n = {n} is outside 1..20000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
for i in range(1, q + 1):
    parts = lines[i].split()
    if not parts:
        fail(f"line {i + 1}: empty")
    if parts[0] == "A":
        if len(parts) != 2 or not 1 <= int(parts[1]) <= 99999:
            fail(f"line {i + 1}: bad A command")
    elif parts[0] == "D":
        if len(parts) != 1:
            fail(f"line {i + 1}: D takes nothing")
    elif parts[0] == "G":
        if len(parts) != 2 or not 1 <= int(parts[1]) <= 10**9:
            fail(f"line {i + 1}: bad G command")
    else:
        fail(f"line {i + 1}: unknown command {parts[0]}")
