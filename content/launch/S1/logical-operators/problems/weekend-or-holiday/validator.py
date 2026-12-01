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
    fail(f"expected 2 numbers separated by a single space, got {len(parts)} parts")
if parts[0] not in ("1", "2", "3", "4", "5", "6", "7"):
    fail(f"d = {parts[0]!r} is not a day number from 1 to 7")
if parts[1] not in ("0", "1"):
    fail(f"h = {parts[1]!r} is not 0 or 1")
