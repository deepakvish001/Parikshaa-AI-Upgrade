import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
q = int(lines[0])
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
parts = lines[1].split()
if len(parts) != q:
    fail(f"line 2: expected {q} numbers, got {len(parts)}")
for p in parts:
    b = int(p)
    if not 1 <= b <= 72:
        fail(f"line 2: berth {b} is outside 1..72")
