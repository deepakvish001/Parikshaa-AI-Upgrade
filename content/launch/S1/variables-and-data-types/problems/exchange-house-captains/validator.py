import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected exactly 2 lines, got {len(lines)}")
for i, name in enumerate(lines, 1):
    if not 1 <= len(name) <= 15:
        fail(f"line {i}: name length {len(name)} is outside 1..15")
    if not all("a" <= c <= "z" or "A" <= c <= "Z" for c in name):
        fail(f"line {i}: name must have English letters only")
