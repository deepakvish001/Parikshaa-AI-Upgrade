import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 3:
    fail("expected at least 3 lines")
n = int(lines[0])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
marks = lines[1].split()
if len(marks) != n:
    fail(f"line 2: expected {n} marks, got {len(marks)}")
for p in marks:
    v = int(p)
    if not 0 <= v <= 200:
        fail(f"line 2: mark {v} is outside 0..200")
q = int(lines[2])
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
if len(lines) != 3 + q:
    fail(f"expected {3 + q} lines, got {len(lines)}")
for k in range(3, 3 + q):
    parts = lines[k].split()
    if len(parts) != 1:
        fail(f"line {k + 1}: expected one roll number")
    r = int(parts[0])
    if not 1 <= r <= n:
        fail(f"line {k + 1}: roll {r} is outside 1..{n}")
