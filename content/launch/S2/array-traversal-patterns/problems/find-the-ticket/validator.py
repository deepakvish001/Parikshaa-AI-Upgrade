import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def number(text, k):
    if text != text.strip() or text == "":
        fail(f"line {k}: expected one number with no extra spaces")
    v = int(text)
    if not 1 <= v <= 10**9:
        fail(f"line {k}: {v} is outside 1..10^9")
    return v


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 3:
    fail("input is too short")
n = int(lines[0])
if not 1 <= n <= 2000:
    fail(f"n = {n} is outside 1..2000")
if lines[1] != lines[1].strip() or "  " in lines[1]:
    fail("line 2: numbers must be separated by single spaces")
parts = lines[1].split()
if len(parts) != n:
    fail(f"line 2: expected {n} numbers, got {len(parts)}")
for p in parts:
    number(p, 2)
q = int(lines[2])
if not 1 <= q <= 2000:
    fail(f"q = {q} is outside 1..2000")
if len(lines) != 3 + q:
    fail(f"expected {3 + q} lines, got {len(lines)}")
for k in range(q):
    number(lines[3 + k], 4 + k)
