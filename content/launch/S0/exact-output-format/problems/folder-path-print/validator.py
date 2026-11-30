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
name = lines[0]
if not 1 <= len(name) <= 15:
    fail(f"name length {len(name)} is outside 1..15")
if not all("a" <= c <= "z" or "A" <= c <= "Z" for c in name):
    fail("name must have English letters only")
