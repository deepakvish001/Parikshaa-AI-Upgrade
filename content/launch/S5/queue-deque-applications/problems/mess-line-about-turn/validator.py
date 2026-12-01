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
if not 1 <= q <= 200000:
    fail(f"q = {q} is outside 1..200000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
prints = 0
for k in range(1, q + 1):
    parts = lines[k].split()
    if not parts:
        fail(f"line {k + 1}: empty")
    op = parts[0]
    if op in ("F", "B"):
        if len(parts) != 2 or not 1 <= int(parts[1]) <= 99999:
            fail(f"line {k + 1}: bad {op} command")
    elif op == "Q":
        if len(parts) != 2 or not 1 <= int(parts[1]) <= 10**9:
            fail(f"line {k + 1}: bad Q command")
        prints += 1
    elif op in ("f", "b"):
        if len(parts) != 1:
            fail(f"line {k + 1}: {op} takes nothing")
        prints += 1
    elif op == "R":
        if len(parts) != 1:
            fail(f"line {k + 1}: R takes nothing")
    else:
        fail(f"line {k + 1}: unknown command {op}")
if prints == 0:
    fail("no command prints anything")
