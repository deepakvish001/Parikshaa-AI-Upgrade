import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
n = int(lines[0])
if not 2 <= n <= 100000:
    fail(f"n = {n} is outside 2..100000")
if lines[1] != lines[1].strip() or "  " in lines[1]:
    fail("line 2: numbers must be separated by single spaces")
parts = lines[1].split()
if len(parts) != n:
    fail(f"line 2: expected {n} numbers, got {len(parts)}")
for p in parts:
    v = int(p)
    if not -2 * 10**9 <= v <= 2 * 10**9:
        fail(f"line 2: {v} is outside -2*10^9..2*10^9")
