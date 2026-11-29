import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if lines[1] != " ".join(lines[1].split()):
    fail("line 2: values must be separated by single spaces")
parts = lines[1].split()
if len(parts) != t:
    fail(f"line 2: expected {t} numbers, got {len(parts)}")
for p in parts:
    v = int(p)
    if not 0 <= v <= 10**18:
        fail(f"line 2: {v} is outside 0..10^18")
