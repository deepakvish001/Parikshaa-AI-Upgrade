import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def number(s, name):
    if not s.isdigit() or (len(s) > 1 and s[0] == "0"):
        fail(f"{name} must be a whole number without signs or leading zeros")
    v = int(s)
    if not 1 <= v <= 1000:
        fail(f"{name} {v} is outside 1..1000")
    return v


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
parts = lines[0].split(" ")
if len(parts) != 2:
    fail("expected 2 numbers separated by one space")
number(parts[0], "length")
number(parts[1], "width")
