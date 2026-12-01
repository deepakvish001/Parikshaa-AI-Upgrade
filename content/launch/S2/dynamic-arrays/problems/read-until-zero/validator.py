import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected 1 line, got {len(lines)}")
line = lines[0]
if line != line.strip() or "  " in line:
    fail("numbers must be separated by single spaces, with no space at the ends")
parts = line.split(" ")
if len(parts) - 1 > 100000:
    fail(f"{len(parts) - 1} numbers before the 0, more than 100000")
if int(parts[-1]) != 0:
    fail("the last number must be the 0 marker")
for p in parts[:-1]:
    v = int(p)
    if v == 0:
        fail("a 0 appears before the last number")
    if not -10**9 <= v <= 10**9:
        fail(f"{v} is outside -10^9..10^9")
