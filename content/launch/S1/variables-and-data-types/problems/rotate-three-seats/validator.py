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
if len(parts) != 3:
    fail("expected three numbers separated by single spaces")
for p in parts:
    if not p.isdigit() or (len(p) > 1 and p[0] == "0"):
        fail(f"bad number {p!r}")
vals = [int(p) for p in parts]
for v in vals:
    if not 1 <= v <= 1000:
        fail(f"badge number {v} is outside 1..1000")
if len(set(vals)) != 3:
    fail("the three badge numbers must be different")
