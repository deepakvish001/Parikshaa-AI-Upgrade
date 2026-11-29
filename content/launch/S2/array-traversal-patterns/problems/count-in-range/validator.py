import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def check(v, where):
    if not -10**9 <= v <= 10**9:
        fail(f"{where}: {v} is outside -10^9..10^9")


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
for k in (1, 2):
    if lines[k] != lines[k].strip() or "  " in lines[k]:
        fail(f"line {k + 1}: numbers must be separated by single spaces")
parts = lines[1].split()
if len(parts) != n:
    fail(f"line 2: expected {n} numbers, got {len(parts)}")
for p in parts:
    check(int(p), "line 2")
lr = lines[2].split()
if len(lr) != 2:
    fail("line 3: expected L and R")
L, R = int(lr[0]), int(lr[1])
check(L, "line 3")
check(R, "line 3")
if L > R:
    fail(f"line 3: L = {L} is bigger than R = {R}")
