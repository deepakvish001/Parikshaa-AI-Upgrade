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
    fail(f"expected 2 flags separated by a single space, got {len(parts)} parts")
for name, p in zip(["a", "p"], parts):
    if p not in ("0", "1"):
        fail(f"{name} = {p!r} is not 0 or 1")
