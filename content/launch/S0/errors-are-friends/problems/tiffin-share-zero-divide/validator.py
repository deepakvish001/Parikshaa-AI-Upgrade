import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def number(s, name, low, high):
    if not s.isdigit() or (len(s) > 1 and s[0] == "0"):
        fail(f"{name} must be a whole number without signs or leading zeros")
    v = int(s)
    if not low <= v <= high:
        fail(f"{name} {v} is outside {low}..{high}")
    return v


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
parts = lines[0].split(" ")
if len(parts) != 3:
    fail("expected 3 numbers separated by single spaces")
total = number(parts[0], "total", 1, 100000)
people = number(parts[1], "people", 1, 100)
number(parts[2], "absent", 0, 100)
if total % people != 0:
    fail(f"total {total} is not a multiple of people {people}")
