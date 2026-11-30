import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected exactly 3 lines, got {len(lines)}")
for i, mark in enumerate(lines, 1):
    if not mark.isdigit() or not mark.isascii():
        fail(f"line {i}: a mark must be a whole number with no spaces")
    if len(mark) > 1 and mark[0] == "0":
        fail(f"line {i}: no leading zeros")
    if not 0 <= int(mark) <= 100:
        fail(f"line {i}: mark {mark} is outside 0..100")
