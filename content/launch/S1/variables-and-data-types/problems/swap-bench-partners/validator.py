import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
parts = lines[0].split(" ")
if len(parts) != 2:
    fail("expected two numbers separated by one space")
for p in parts:
    if not p.isdigit() or (len(p) > 1 and p[0] == "0"):
        fail(f"bad number {p!r}")
a, b = int(parts[0]), int(parts[1])
for v in (a, b):
    if not 1 <= v <= 1000:
        fail(f"roll number {v} is outside 1..1000")
if a == b:
    fail("the two roll numbers must be different")
