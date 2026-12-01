import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if not lines[0].isdigit() or lines[0].startswith("0"):
    fail(f"first line {lines[0]!r} is not a positive integer")
n = int(lines[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"expected {n} colours on line 2, got {len(parts)}")
for i, t in enumerate(parts):
    if t not in ("0", "1", "2"):
        fail(f"colour {i + 1}: {t!r} is not 0, 1 or 2")
