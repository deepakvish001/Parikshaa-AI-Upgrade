import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected 1 line, got {len(lines)}")
parts = lines[0].split()
if len(parts) != 2:
    fail("expected 2 numbers: l r")
l, r = int(parts[0]), int(parts[1])
if not 1 <= l <= r <= 50000:
    fail(f"need 1 <= l <= r <= 50000, got l = {l}, r = {r}")
