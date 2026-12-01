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
if not 1 <= q <= 150000:
    fail(f"q = {q} is outside 1..150000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
placed = 0
for t in range(1, q + 1):
    parts = lines[t].split()
    if not parts:
        fail(f"line {t + 1}: empty")
    op = parts[0]
    if op == "a":
        if len(parts) != 2 or not 1 <= int(parts[1]) <= 10**9:
            fail(f"line {t + 1}: expected 'a x' with 1 <= x <= 10^9")
        placed += 1
    elif op == "c":
        if len(parts) != 2 or not 1 <= int(parts[1]) <= placed:
            fail(f"line {t + 1}: expected 'c id' with 1 <= id <= {placed} (orders placed so far)")
    elif op in ("s", "n"):
        if len(parts) != 1:
            fail(f"line {t + 1}: '{op}' takes no number")
    else:
        fail(f"line {t + 1}: unknown command {op}")
